package posters

import (
	"crypto/sha1"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"github.com/gin-gonic/gin"

	sets "server/settings"
	"server/torr"
)

const maxPosterSize = 8 << 20

var fetchMu sync.Mutex

func cacheDir() string {
	return filepath.Join(sets.Path, "posters")
}

// posterOf returns the poster of a known torrent (active or saved): the only links served.
func posterOf(hash string) string {
	for _, t := range torr.ListTorrent() {
		if strings.EqualFold(t.Hash().HexString(), hash) {
			return t.Poster
		}
	}
	return ""
}

// Serve godoc
//
//	@Summary		Torrent poster
//	@Description	The torrent's poster image, fetched once and cached by the server, for clients
//	@Description	that can't reach the image host themselves. Only posters of known torrents.
//	@Tags			API
//	@Param			hash	path	string	true	"Torrent hash"
//	@Produce		image/jpeg
//	@Success		200
//	@Failure		404
//	@Router			/poster/{hash} [get]
func Serve(c *gin.Context) {
	link := posterOf(c.Param("hash"))
	if !strings.HasPrefix(link, "http://") && !strings.HasPrefix(link, "https://") {
		c.Status(http.StatusNotFound)
		return
	}
	sum := sha1.Sum([]byte(link))
	name := hex.EncodeToString(sum[:])
	file := filepath.Join(cacheDir(), name)
	if _, err := os.Stat(file); err != nil {
		if err := fetch(link, file); err != nil {
			c.Status(http.StatusBadGateway)
			return
		}
	}
	etag := `"` + name[:16] + `"`
	if c.GetHeader("If-None-Match") == etag {
		c.Status(http.StatusNotModified)
		return
	}
	c.Header("Cache-Control", "public, max-age=604800")
	c.Header("ETag", etag)
	c.File(file)
}

func fetch(link, file string) error {
	fetchMu.Lock()
	defer fetchMu.Unlock()
	if _, err := os.Stat(file); err == nil {
		return nil
	}
	req, err := http.NewRequest("GET", link, nil)
	if err != nil {
		return err
	}
	// Some image hosts (fastpic.org) answer 404 to the default "Go-http-client" agent
	req.Header.Set("User-Agent", "Mozilla/5.0")
	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK || !strings.HasPrefix(resp.Header.Get("Content-Type"), "image/") {
		return fmt.Errorf("poster %s: %s %s", link, resp.Status, resp.Header.Get("Content-Type"))
	}
	if err := os.MkdirAll(cacheDir(), 0o755); err != nil {
		return err
	}
	tmp, err := os.CreateTemp(cacheDir(), "dl-*")
	if err != nil {
		return err
	}
	n, err := io.Copy(tmp, io.LimitReader(resp.Body, maxPosterSize+1))
	tmp.Close()
	if err != nil || n > maxPosterSize {
		os.Remove(tmp.Name())
		return fmt.Errorf("poster %s: too large or broken", link)
	}
	return os.Rename(tmp.Name(), file)
}
