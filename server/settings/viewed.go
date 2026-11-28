package settings

import (
	"encoding/json"

	"server/log"
)

type Viewed struct {
	Hash      string  `json:"hash"`
	FileIndex int     `json:"file_index"`
	TimeCode  float64 `json:"timecode"`
	// Last marks the file opened most recently, which is where watching continues.
	// Viewed marks alone can't tell that: a rewatch from the start leaves the old
	// marks further down the list.
	Last bool `json:"last,omitempty"`
}

// The xpath starts with "Viewed", so the router keeps it in the same storage as the marks.
const lastPlayedXPath = "ViewedLast"

type lastPlayed struct {
	FileIndex int `json:"file_index"`
}

// GetLastPlayed returns the index of the file opened last in the torrent, or -1.
func GetLastPlayed(hash string) int {
	var lp lastPlayed
	if buf := tdb.Get(lastPlayedXPath, hash); len(buf) == 0 || json.Unmarshal(buf, &lp) != nil {
		return -1
	}
	return lp.FileIndex
}

// SetLastPlayed records the file as opened last. Players reconnect on every seek, so an
// unchanged index is not written again.
func SetLastPlayed(hash string, fileIndex int) {
	if GetLastPlayed(hash) == fileIndex {
		return
	}
	buf, err := json.Marshal(lastPlayed{FileIndex: fileIndex})
	if err != nil {
		return
	}
	tdb.Set(lastPlayedXPath, hash, buf)
}

func readIndexes(buf []byte) map[int]float64 {
	m := map[int]float64{}
	if json.Unmarshal(buf, &m) == nil {
		return m
	}
	var old map[int]struct{}
	if json.Unmarshal(buf, &old) == nil {
		for k := range old {
			m[k] = 0
		}
	}
	return m
}

func SetViewed(vv *Viewed) {
	val := vv.TimeCode
	if BTsets == nil || !BTsets.TrackTimecode {
		val = 0
	}

	m := readIndexes(tdb.Get("Viewed", vv.Hash))
	m[vv.FileIndex] = val
	buf, err := json.Marshal(m)
	if err == nil {
		tdb.Set("Viewed", vv.Hash, buf)
	} else {
		log.TLogln("Error set viewed:", err)
	}
}

func RemViewed(vv *Viewed) {
	buf := tdb.Get("Viewed", vv.Hash)
	m := readIndexes(buf)
	if vv.FileIndex == -1 || GetLastPlayed(vv.Hash) == vv.FileIndex {
		tdb.Rem(lastPlayedXPath, vv.Hash)
	}
	if vv.FileIndex != -1 {
		delete(m, vv.FileIndex)
		buf, err := json.Marshal(m)
		if err == nil {
			tdb.Set("Viewed", vv.Hash, buf)
		}
	} else {
		tdb.Rem("Viewed", vv.Hash)
	}
}

func ListViewed(hash string) []*Viewed {
	if hash != "" {
		buf := tdb.Get("Viewed", hash)
		if len(buf) == 0 {
			return []*Viewed{}
		}
		m := readIndexes(buf)
		last := GetLastPlayed(hash)
		var ret []*Viewed
		for i, tc := range m {
			ret = append(ret, &Viewed{Hash: hash, FileIndex: i, TimeCode: tc, Last: i == last})
		}
		return ret
	} else {
		var ret []*Viewed
		keys := tdb.List("Viewed")
		for _, key := range keys {
			buf := tdb.Get("Viewed", key)
			if len(buf) == 0 {
				continue
			}
			m := readIndexes(buf)
			last := GetLastPlayed(key)
			for i, tc := range m {
				ret = append(ret, &Viewed{Hash: key, FileIndex: i, TimeCode: tc, Last: i == last})
			}
		}
		return ret
	}
}
