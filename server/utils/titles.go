package utils

import (
	"path"
	"regexp"
	"strconv"
	"strings"
)

// Search queries for poster lookup, built from a torrent title such as
// "Секс в большом городе / Sex and the City / Сезон: 1-6 / ... [1998-2004, WEB-DL 1080p]",
// "[Beatrice-Raws] Steins;Gate [BDRip 1920x1080]" or "Sex.and.the.City.S02.1080p.WEB-DL".

var (
	titleYear    = regexp.MustCompile(`(?:^|[^0-9])((?:19|20)\d{2})(?:[^0-9]|$)`)
	titleMarkers = regexp.MustCompile(`(?i)(?:^|[\s.\-_(])(?:сезон|сезоны|серии|серия|season|seasons|series|complete|сериал|s\d{1,2}(?:e\d{1,4})?|\d{1,2}x\d{1,3}|e\d{1,4}|ep\d{1,4})(?:[\s.\-_:)]|$)`)
	titleJunk    = regexp.MustCompile(`(?i)\b(?:\d{3,4}[pi]|web[- ]?dl|web[- ]?rip|bd[- ]?rip|blu[- ]?ray|hdtv|dvd[- ]?rip|hdrip|remux|x26[45]|h ?26[45]|hevc|avc|aac|ac3|dts|flac|truehd|\d+xrus|rus|eng|sub|subs|dub|mvo|dvo|avo|ost|tv|ona|ova|movie)\b`)
	titleSpaces  = regexp.MustCompile(`\s+`)
	titleLetter  = regexp.MustCompile(`\pL`)
)

// TitleYear returns a release year mentioned in the title, or 0.
func TitleYear(title string) int {
	// "1920x1080" is a resolution, not a year
	if m := titleYear.FindStringSubmatch(epTech.ReplaceAllString(title, " ")); m != nil {
		y, _ := strconv.Atoi(m[1])
		return y
	}
	return 0
}

func cleanTitlePart(part string) string {
	p := part
	// "Sex.and.the.City.S02.1080p" style names have no spaces
	if !strings.Contains(strings.TrimSpace(p), " ") {
		p = strings.NewReplacer(".", " ", "_", " ").Replace(p)
	}
	cut := len(p)
	for _, re := range []*regexp.Regexp{titleMarkers, titleJunk, titleYear} {
		if loc := re.FindStringIndex(p); loc != nil && loc[0] < cut {
			cut = loc[0]
		}
	}
	p = titleSpaces.ReplaceAllString(p[:cut], " ")
	return strings.Trim(p, " -–—·:,.;|")
}

// TitleQueries returns up to two search queries (e.g. the local and the original name).
func TitleQueries(title string) []string {
	t := epBracket.ReplaceAllString(title, " ")
	t = strings.ReplaceAll(t, "|", "/")
	var out []string
	seen := map[string]bool{}
	for _, part := range strings.Split(t, "/") {
		q := cleanTitlePart(part)
		key := strings.ToLower(q)
		if len([]rune(q)) < 2 || !titleLetter.MatchString(q) || seen[key] {
			continue
		}
		seen[key] = true
		out = append(out, q)
		if len(out) == 2 {
			break
		}
	}
	return out
}

// LooksLikeSeries reports whether the title or the video files of a torrent look like a series.
func LooksLikeSeries(title string, paths []string) bool {
	if loc := titleMarkers.FindStringIndex(title); loc != nil {
		return true
	}
	episodes := 0
	for _, p := range paths {
		if GetMimeType(p) != "video/*" {
			continue
		}
		if info := parseEpisodeInfo(path.Clean(p)); info.hasEpisode {
			episodes++
		}
	}
	return episodes >= 2
}
