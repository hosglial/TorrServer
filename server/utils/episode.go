package utils

import (
	"fmt"
	"path"
	"regexp"
	"sort"
	"strconv"
	"strings"
)

// Episode detection for playlist titles. Same rules as the web UI's
// TorrentFunctions/episodes.js: SxxEyy, NxNN, season/episode words, a season in the file or
// folder name, and absolute numbering used by anime releases ("Show 01 [BDRip 1920x1080].mkv").

var (
	epSxxExx  = regexp.MustCompile(`(?i)(?:^|[^0-9a-z])s(\d{1,3})[.\-_ ]*e(\d{1,4})(?:[^0-9a-z]|$)`)
	epNxNN    = regexp.MustCompile(`(?i)(?:^|[^0-9a-z])(\d{1,2})x(\d{1,3})(?:[^0-9a-z]|$)`)
	epSeason  = regexp.MustCompile(`(?i)(?:season|sezon|сезон)[- ._]*(\d{1,3})|(\d{1,3})(?:st|nd|rd|th)?[- ._]*(?:season|sezon|сезон)|(?:^|[^0-9a-z])s(\d{1,2})(?:[^0-9a-z]|$)`)
	epWord    = regexp.MustCompile(`(?i)(?:episode|ep|серия|серии)[- .]*(\d{1,4})`)
	epBracket = regexp.MustCompile(`\[[^\]]*\]|\([^)]*\)|\{[^}]*\}`)
	epTech    = regexp.MustCompile(`(?i)\b\d{3,4}x\d{3,4}\b|\b\d{3,4}[pi]\b|\b[xh]\.?26[45]\b|\b(?:10|8)[- ]?bit\b|\b\d\.\d\b`)
	epNumber  = regexp.MustCompile(`(?:^|[\s._\-#])(\d{1,4})(?:v\d)?(?:$|[\s._\-])`)
	epJunk    = regexp.MustCompile(`(?i)\b(?:\d{3,4}[pi]|web[- ]?dl|web[- ]?rip|bd[- ]?rip|blu[- ]?ray|hdtv|dvd[- ]?rip|hdrip|remux|x26[45]|h ?26[45]|hevc|avc|aac|ac3|dts|flac|truehd|\d+xrus|rus|eng|sub|subs)\b`)
	epExt     = regexp.MustCompile(`(?i)\.[a-z0-9]{2,4}$`)
	epSpaces  = regexp.MustCompile(`\s+`)
)

type episodeInfo struct {
	season, episode       int
	hasSeason, hasEpisode bool
}

func firstGroup(m []string) (int, bool) {
	for i := 1; i < len(m); i++ {
		if m[i] != "" {
			n, err := strconv.Atoi(m[i])
			return n, err == nil
		}
	}
	return 0, false
}

func absoluteEpisode(name string) (int, bool) {
	cleaned := epTech.ReplaceAllString(epBracket.ReplaceAllString(epExt.ReplaceAllString(name, ""), " "), " ")
	found, ok := 0, false
	for _, m := range epNumber.FindAllStringSubmatch(cleaned, -1) {
		n, err := strconv.Atoi(m[1])
		if err != nil || (n >= 1900 && n <= 2099) {
			continue
		}
		found, ok = n, true
	}
	return found, ok
}

func parseEpisodeInfo(filePath string) episodeInfo {
	norm := strings.ReplaceAll(filePath, "\\", "/")
	name := path.Base(norm)
	dir := path.Dir(norm)

	if m := epSxxExx.FindStringSubmatch(name); m != nil {
		return episodeInfo{atoiOr0(m[1]), atoiOr0(m[2]), true, true}
	}
	if m := epSxxExx.FindStringSubmatch(norm); m != nil {
		return episodeInfo{atoiOr0(m[1]), atoiOr0(m[2]), true, true}
	}
	if m := epNxNN.FindStringSubmatch(name); m != nil {
		return episodeInfo{atoiOr0(m[1]), atoiOr0(m[2]), true, true}
	}

	var info episodeInfo
	info.season, info.hasSeason = firstGroup(epSeason.FindStringSubmatch(name))
	if !info.hasSeason && dir != "." {
		info.season, info.hasSeason = firstGroup(epSeason.FindStringSubmatch(dir))
	}
	info.episode, info.hasEpisode = firstGroup(epWord.FindStringSubmatch(name))
	if !info.hasEpisode {
		info.episode, info.hasEpisode = absoluteEpisode(name)
	}
	return info
}

func atoiOr0(s string) int {
	n, _ := strconv.Atoi(s)
	return n
}

// showName is the file name without tags, the episode marker and everything after it:
// "Sex.and.the.City.S02E03.1080p.WEB-DL.mkv" -> "Sex and the City".
func showName(filePath string) string {
	name := epExt.ReplaceAllString(path.Base(strings.ReplaceAll(filePath, "\\", "/")), "")
	name = epBracket.ReplaceAllString(name, " ")
	name = strings.NewReplacer(".", " ", "_", " ").Replace(name)
	name = epSpaces.ReplaceAllString(name, " ")

	cut := len(name)
	for _, re := range []*regexp.Regexp{epSxxExx, epNxNN, epWord, epSeason, epJunk} {
		if loc := re.FindStringIndex(name); loc != nil && loc[0] < cut {
			cut = loc[0]
		}
	}
	// absolute episode number: the last standalone number
	last := -1
	for _, m := range epNumber.FindAllStringSubmatchIndex(name, -1) {
		if n := atoiOr0(name[m[2]:m[3]]); n >= 1900 && n <= 2099 {
			continue
		}
		last = m[0]
	}
	if last >= 0 && last < cut {
		cut = last
	}
	return strings.Trim(name[:cut], " -–—·:")
}

// EpisodeTitles returns short playlist titles ("S02E03 · Show", "E01 · Show") for the
// given file paths, keyed by position. Files without an episode number keep a cleaned name.
// When no file names a season but numbering restarts in every folder, each folder counts
// as the next season.
func EpisodeTitles(paths []string) []string {
	infos := make([]episodeInfo, len(paths))
	anySeason := false
	for i, p := range paths {
		infos[i] = parseEpisodeInfo(p)
		anySeason = anySeason || infos[i].hasSeason
	}

	if !anySeason {
		folders := map[string]bool{}
		seen := map[int]bool{}
		restarts := false
		for i, p := range paths {
			if !infos[i].hasEpisode {
				continue
			}
			folders[path.Dir(strings.ReplaceAll(p, "\\", "/"))] = true
			restarts = restarts || seen[infos[i].episode]
			seen[infos[i].episode] = true
		}
		if len(folders) > 1 && restarts {
			order := make([]string, 0, len(folders))
			for f := range folders {
				order = append(order, f)
			}
			sort.Strings(order)
			for i, p := range paths {
				if !infos[i].hasEpisode {
					continue
				}
				dir := path.Dir(strings.ReplaceAll(p, "\\", "/"))
				for n, f := range order {
					if f == dir {
						infos[i].season, infos[i].hasSeason = n+1, true
					}
				}
			}
		}
	}

	titles := make([]string, len(paths))
	for i, p := range paths {
		show := showName(p)
		code := ""
		switch {
		case infos[i].hasEpisode && infos[i].hasSeason:
			code = fmt.Sprintf("S%02dE%02d", infos[i].season, infos[i].episode)
		case infos[i].hasEpisode:
			code = fmt.Sprintf("E%02d", infos[i].episode)
		}
		switch {
		case code != "" && show != "":
			titles[i] = code + " · " + show
		case code != "":
			titles[i] = code
		case show != "":
			titles[i] = show
		default:
			titles[i] = path.Base(strings.ReplaceAll(p, "\\", "/"))
		}
	}
	return titles
}
