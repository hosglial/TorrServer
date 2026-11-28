package utils

import (
	"reflect"
	"testing"
)

func TestTitleQueries(t *testing.T) {
	cases := []struct {
		title string
		want  []string
		year  int
	}{
		{"Секс в большом городе / Sex and the City / Сезон: 1-6 / Серии: 1-94 из 94 (Даррен Стар) [1998-2004, США, драма, WEB-DL 1080p] MVO",
			[]string{"Секс в большом городе", "Sex and the City"}, 1998},
		{"[Beatrice-Raws] Steins;Gate [BDRip 1920x1080 HEVC TrueHD]", []string{"Steins;Gate"}, 0},
		{"Sex.and.the.City.Complete.Series.1080p.WEB-DL.2xRus.Eng.TeamHD", []string{"Sex and the City"}, 0},
		{"Lara Croft Tomb Raider: The Cradle of Life [2003, HDRip] Dub", []string{"Lara Croft Tomb Raider: The Cradle of Life"}, 2003},
		{"Дневник будущего / Mirai Nikki / The Future Diary [TV] [26 из 26] [RUS(int), JAP+Sub] [2011, триллер, BDRip] [1080p]",
			[]string{"Дневник будущего", "Mirai Nikki"}, 2011},
		{"Киберпанк: Бегущие по краю 2 / Cyberpunk: Edgerunners 2 [ONA] [10 из 10] [2026, Фантастика, WEB-DL] [1080p]",
			[]string{"Киберпанк: Бегущие по краю 2", "Cyberpunk: Edgerunners 2"}, 2026},
		{"Gravity.Falls.S01-S02.1080p.BluRay.x264", []string{"Gravity Falls"}, 0},
	}
	for _, c := range cases {
		if got := TitleQueries(c.title); !reflect.DeepEqual(got, c.want) {
			t.Errorf("%q: got %q, want %q", c.title, got, c.want)
		}
		if got := TitleYear(c.title); got != c.year {
			t.Errorf("%q: year %d, want %d", c.title, got, c.year)
		}
	}
}

func TestLooksLikeSeries(t *testing.T) {
	if !LooksLikeSeries("Sex and the City / Сезон: 1-6", nil) {
		t.Error("season marker in title")
	}
	if !LooksLikeSeries("Steins;Gate", []string{"SG/Steins;Gate 01 [BD].mkv", "SG/Steins;Gate 02 [BD].mkv"}) {
		t.Error("numbered episodes")
	}
	if LooksLikeSeries("Lara Croft Tomb Raider: The Cradle of Life [2003]", []string{"Lara.Croft.2003.mkv"}) {
		t.Error("a film")
	}
}
