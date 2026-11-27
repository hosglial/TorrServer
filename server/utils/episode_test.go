package utils

import "testing"

func TestEpisodeTitles(t *testing.T) {
	cases := []struct {
		paths []string
		want  []string
	}{
		{
			paths: []string{"Sex.and.the.City.S02E03.1080p.WEB-DL.2xRus.Eng.TeamHD.mkv"},
			want:  []string{"S02E03 · Sex and the City"},
		},
		{
			paths: []string{
				"[Beatrice-Raws] Steins;Gate [BDRip 1920x1080 HEVC TrueHD]/[Beatrice-Raws] Steins;Gate 01 [BDRip 1920x1080 HEVC TrueHD].mkv",
				"[Beatrice-Raws] Steins;Gate [BDRip 1920x1080 HEVC TrueHD]/[Beatrice-Raws] Steins;Gate Kyoukaimenjou no Missing Link [BDRip 1920x1080 HEVC TrueHD].mkv",
			},
			want: []string{"E01 · Steins;Gate", "Steins;Gate Kyoukaimenjou no Missing Link"},
		},
		{
			paths: []string{"[SubsPlease] Show S2 - 05 (1080p).mkv"},
			want:  []string{"S02E05 · Show"},
		},
		{
			paths: []string{"Show/Season 02/Show - 07.mkv", "Show/Сезон 3/Серия 3.mkv"},
			want:  []string{"S02E07 · Show", "S03E03"},
		},
		{
			paths: []string{"Show/01.mkv", "Show/02.mkv", "Show II/01.mkv"},
			want:  []string{"S01E01", "S01E02", "S02E01"},
		},
		{
			paths: []string{"A/01.mkv", "B/02.mkv"},
			want:  []string{"E01", "E02"},
		},
		{
			paths: []string{"Movie.2019.1080p.BluRay.x264.mkv"},
			want:  []string{"Movie 2019"},
		},
	}
	for _, c := range cases {
		got := EpisodeTitles(c.paths)
		for i := range c.want {
			if got[i] != c.want[i] {
				t.Errorf("%q: got %q, want %q", c.paths[i], got[i], c.want[i])
			}
		}
	}
}
