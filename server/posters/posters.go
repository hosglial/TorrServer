// Package posters finds posters on TMDB for torrents added without one and serves them
// from a local cache, so clients that can't reach TMDB (a TV box on another network) still
// get them through TorrServer.
package posters

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"server/log"
	sets "server/settings"
	"server/torr"
	"server/utils"
)

const (
	scanInterval = 10 * time.Minute
	retryAfter   = 24 * time.Hour
	requestGap   = 300 * time.Millisecond // well under TMDB's rate limit
)

var (
	kick    = make(chan struct{}, 1)
	mu      sync.Mutex
	tried   = map[string]time.Time{} // hash -> last failed lookup
	client  = &http.Client{Timeout: 15 * time.Second}
	runOnce sync.Once
)

// Run starts the background lookup. Safe to call more than once.
func Run() {
	runOnce.Do(func() {
		go func() {
			time.Sleep(30 * time.Second) // let the server and the DB settle
			for {
				scan()
				select {
				case <-kick:
				case <-time.After(scanInterval):
				}
			}
		}()
	})
}

// Kick asks for a lookup soon, e.g. after a torrent was added.
func Kick() {
	select {
	case kick <- struct{}{}:
	default:
	}
}

func apiKey() string {
	if sets.BTsets == nil {
		return ""
	}
	return strings.TrimSpace(sets.BTsets.TMDBSettings.APIKey)
}

type tsFiles struct {
	TorrServer struct {
		Files []struct {
			Path string `json:"path"`
		} `json:"Files"`
	} `json:"TorrServer"`
}

func scan() {
	if apiKey() == "" || sets.ReadOnly {
		return
	}
	found := 0
	for _, db := range sets.ListTorrent() {
		if db.Poster != "" {
			continue
		}
		hash := db.InfoHash.HexString()
		mu.Lock()
		last, seen := tried[hash]
		mu.Unlock()
		if seen && time.Since(last) < retryAfter {
			continue
		}
		var paths []string
		var files tsFiles
		if db.Data != "" && json.Unmarshal([]byte(db.Data), &files) == nil {
			for _, f := range files.TorrServer.Files {
				paths = append(paths, f.Path)
			}
		}
		title := db.Title
		if title == "" && db.TorrentSpec != nil {
			title = db.DisplayName
		}
		poster, err := Find(title, db.Category, paths)
		if err != nil {
			log.TLogln("Poster lookup failed:", err)
			return // TMDB unreachable or the key is wrong: try again on the next scan
		}
		if poster == "" || !torr.SetPoster(hash, poster) {
			mu.Lock()
			tried[hash] = time.Now()
			mu.Unlock()
			continue
		}
		found++
	}
	if found > 0 {
		log.TLogln("Posters found on TMDB:", found)
	}
}

// Find returns a TMDB poster URL for the torrent, or "" when nothing matches.
func Find(title, category string, paths []string) (string, error) {
	kind := "multi"
	switch {
	case category == "tv" || utils.LooksLikeSeries(title, paths):
		kind = "tv"
	case category == "movie":
		kind = "movie"
	}
	year := utils.TitleYear(title)
	for _, q := range utils.TitleQueries(title) {
		// with the year first: it separates remakes and same-name shows
		if year > 0 && kind != "multi" {
			if p, err := search(kind, q, year); err != nil || p != "" {
				return p, err
			}
		}
		if p, err := search(kind, q, 0); err != nil || p != "" {
			return p, err
		}
	}
	return "", nil
}

func search(kind, query string, year int) (string, error) {
	cfg := sets.BTsets.TMDBSettings
	base := strings.TrimRight(cfg.APIURL, "/")
	if base == "" {
		base = "https://api.themoviedb.org"
	}
	params := url.Values{"query": {query}, "language": {"ru-RU"}, "include_adult": {"false"}}
	if year > 0 {
		if kind == "tv" {
			params.Set("first_air_date_year", fmt.Sprint(year))
		} else {
			params.Set("year", fmt.Sprint(year))
		}
	}
	key := apiKey()
	// a v4 read access token is a JWT; a v3 key goes in the query
	bearer := strings.Count(key, ".") == 2
	if !bearer {
		params.Set("api_key", key)
	}
	req, err := http.NewRequest("GET", base+"/3/search/"+kind+"?"+params.Encode(), nil)
	if err != nil {
		return "", err
	}
	if bearer {
		req.Header.Set("Authorization", "Bearer "+key)
	}
	req.Header.Set("Accept", "application/json")
	time.Sleep(requestGap)
	resp, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		return "", fmt.Errorf("TMDB search: %s", resp.Status)
	}
	var out struct {
		Results []struct {
			PosterPath string `json:"poster_path"`
			MediaType  string `json:"media_type"`
		} `json:"results"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return "", err
	}
	for _, r := range out.Results {
		if r.PosterPath == "" || (kind == "multi" && r.MediaType != "movie" && r.MediaType != "tv") {
			continue
		}
		img := strings.TrimRight(cfg.ImageURL, "/")
		if img == "" {
			img = "https://image.tmdb.org"
		}
		return img + "/t/p/w500" + r.PosterPath, nil
	}
	return "", nil
}
