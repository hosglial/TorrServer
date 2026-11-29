package settings

import (
	"encoding/json"
	"strings"
)

// TrackChoice is one audio or subtitle track picked for a series. Players match it in every
// episode by language and title first and fall back to the position among tracks of that
// kind, since the order can differ between episodes.
type TrackChoice struct {
	Lang  string `json:"lang,omitempty"`
	Title string `json:"title,omitempty"`
	// Index is the 1-based position among tracks of the same kind, like mpv's aid and sid.
	Index int `json:"index,omitempty"`
	// Off turns subtitles off.
	Off bool `json:"off,omitempty"`
}

// Tracks is the audio and subtitle choice for a torrent. A missing choice leaves the
// player's own default.
type Tracks struct {
	Audio *TrackChoice `json:"audio,omitempty"`
	Sub   *TrackChoice `json:"sub,omitempty"`
}

// The xpath starts with "Viewed", so the router keeps it in the same storage as the marks.
const tracksXPath = "ViewedTracks"

func GetTracks(hash string) Tracks {
	var t Tracks
	if buf := tdb.Get(tracksXPath, strings.ToLower(hash)); len(buf) > 0 {
		_ = json.Unmarshal(buf, &t)
	}
	return t
}

func SetTracks(hash string, t Tracks) error {
	hash = strings.ToLower(hash)
	if t.Audio == nil && t.Sub == nil {
		tdb.Rem(tracksXPath, hash)
		return nil
	}
	buf, err := json.Marshal(t)
	if err != nil {
		return err
	}
	tdb.Set(tracksXPath, hash, buf)
	return nil
}
