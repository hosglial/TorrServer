// Season/episode detection for the "Continue" block. Same rules as the server's
// mcp/episode.go (SxxEyy, NxNN, season/episode words), plus absolute numbering used by
// anime releases ("Show 01 [BDRip 1920x1080].mkv"), which neither the server nor
// parse-torrent-title handle: ptt reads "1920x1080" as season 19 episode 20.

const reSxxExx = /(?:^|[^0-9a-z])s(\d{1,3})[.\-_ ]*e(\d{1,4})(?:[^0-9a-z]|$)/i
const reNxNN = /(?:^|[^0-9a-z])(\d{1,2})x(\d{1,3})(?:[^0-9a-z]|$)/i
const reSeason =
  /(?:season|sezon|сезон)[- ._]*(\d{1,3})|(\d{1,3})(?:st|nd|rd|th)?[- ._]*(?:season|sezon|сезон)|(?:^|[^0-9a-z])s(\d{1,2})(?=[^0-9a-z]|$)/i
const reEpWord = /(?:episode|ep|серия|серии)[- .]*(\d{1,4})/i
const reSample = /(?:^|[._\-\s[(])(?:sample|trailer|preview)(?:[._\-\s\])]|$)/i

const baseName = path => path.split('\\').pop().split('/').pop()
const dirName = path => path.replace(/\\/g, '/').split('/').slice(0, -1).join('/')
const withoutExt = name => name.replace(/\.[a-z0-9]{2,4}$/i, '')
const firstInt = match => {
  if (!match) return undefined
  const value = match.slice(1).find(group => group !== undefined)
  return value === undefined ? undefined : Number(value)
}

// "Show 01 [BDRip 1920x1080 HEVC]" -> 1: drop bracketed tags and technical tokens, then
// take the last standalone number that can't be a year.
const absoluteEpisode = name => {
  const cleaned = withoutExt(name)
    .replace(/\[[^\]]*\]|\([^)]*\)|\{[^}]*\}/g, ' ')
    .replace(/\b\d{3,4}x\d{3,4}\b|\b\d{3,4}[pi]\b|\b[xh]\.?26[45]\b|\b(?:10|8)[- ]?bit\b|\b\d\.\d\b/gi, ' ')
  const numbers = [...cleaned.matchAll(/(?:^|[\s._#-])(\d{1,4})(?:v\d)?(?=$|[\s._-])/g)]
    .map(match => Number(match[1]))
    .filter(n => !(n >= 1900 && n <= 2099))
  return numbers.length ? numbers[numbers.length - 1] : undefined
}

export const isSamplePath = path => reSample.test(baseName(path))

export const parseEpisode = path => {
  const norm = path.replace(/\\/g, '/')
  const name = baseName(norm)

  const sxe = name.match(reSxxExx) || norm.match(reSxxExx)
  if (sxe) return { season: Number(sxe[1]), episode: Number(sxe[2]) }

  const nxn = name.match(reNxNN)
  if (nxn) return { season: Number(nxn[1]), episode: Number(nxn[2]) }

  // season in the file name wins over one in a folder name ("Show S2/Show S2 - 05.mkv")
  const season = firstInt(name.match(reSeason)) ?? firstInt(dirName(norm).match(reSeason))
  const episode = firstInt(name.match(reEpWord)) ?? absoluteEpisode(name)
  return { season, episode }
}

const rank = value => (value === undefined ? Number.MAX_SAFE_INTEGER : value)
const byPath = (a, b) => a.localeCompare(b, undefined, { numeric: true })

// No season anywhere, but numbering restarts in every folder ("Show/01..12", "Show II/01..12"):
// treat each folder as the next season, in folder order.
const inferSeasonsFromFolders = episodes => {
  if (episodes.some(({ season }) => season !== undefined)) return episodes
  const numbered = episodes.filter(({ episode }) => episode !== undefined)
  const folders = [...new Set(numbered.map(({ path }) => dirName(path)))].sort(byPath)
  if (folders.length < 2) return episodes
  const seen = new Set()
  const restarts = numbered.some(({ episode }) => {
    if (seen.has(episode)) return true
    seen.add(episode)
    return false
  })
  if (!restarts) return episodes
  return episodes.map(file =>
    file.episode === undefined ? file : { ...file, season: folders.indexOf(dirName(file.path)) + 1 },
  )
}

// Playable files in watching order. Files without an episode number (OVA, extras) go last.
export const getEpisodes = (playableFileList, { includeSamples = false } = {}) =>
  inferSeasonsFromFolders(
    (playableFileList || [])
      .filter(({ path }) => includeSamples || !isSamplePath(path))
      .map(file => ({ ...file, ...parseEpisode(file.path) })),
  ).sort(
    (a, b) =>
      (a.episode === undefined) - (b.episode === undefined) ||
      (a.season ?? 0) - (b.season ?? 0) ||
      rank(a.episode) - rank(b.episode) ||
      byPath(a.path, b.path),
  )

// Where watching continues: the file opened last, or, without that record (older servers,
// marks set by hand), the furthest viewed episode. -1 when nothing was watched.
export const resumePosition = (episodes, viewedIds, lastPlayedId) => {
  const viewed = new Set(viewedIds || [])
  if (!viewed.size) return -1
  const lastPlayed = viewed.has(lastPlayedId) ? episodes.findIndex(({ id }) => id === lastPlayedId) : -1
  if (lastPlayed >= 0) return lastPlayed
  return episodes.reduce((last, { id }, position) => (viewed.has(id) ? position : last), -1)
}

const pad = n => String(n).padStart(2, '0')

export const episodeLabel = episode => {
  if (!episode) return ''
  const { season, episode: number, path } = episode
  if (season !== undefined && number !== undefined) return `S${pad(season)}E${pad(number)}`
  if (number !== undefined) return `E${pad(number)}`
  return (
    withoutExt(baseName(path))
      .replace(/\[[^\]]*\]/g, '')
      .trim() || baseName(path)
  )
}

const reJunk =
  /\b(?:\d{3,4}[pi]|web[- ]?dl|web[- ]?rip|bd[- ]?rip|blu[- ]?ray|hdtv|dvd[- ]?rip|hdrip|remux|x26[45]|h ?26[45]|hevc|avc|aac|ac3|dts|flac|truehd|\d+xrus|rus|eng|sub|subs)\b/i

// The file name without tags, the episode marker and everything after it:
// "Sex.and.the.City.S02E03.1080p.WEB-DL.mkv" -> "Sex and the City". Same as the server's
// utils.showName, which titles playlist entries.
export const showName = path => {
  const name = withoutExt(baseName(path))
    .replace(/\[[^\]]*\]|\([^)]*\)|\{[^}]*\}/g, ' ')
    .replace(/[._]/g, ' ')
    .replace(/\s+/g, ' ')
  let cut = name.length
  ;[reSxxExx, reNxNN, reEpWord, reSeason, reJunk].forEach(re => {
    const index = name.search(re)
    if (index >= 0 && index < cut) cut = index
  })
  const numbers = [...name.matchAll(/(?:^|[\s._#-])(\d{1,4})(?:v\d)?(?=$|[\s._-])/g)].filter(
    match => !(Number(match[1]) >= 1900 && Number(match[1]) <= 2099),
  )
  if (numbers.length && numbers[numbers.length - 1].index < cut) cut = numbers[numbers.length - 1].index
  return name.slice(0, cut).replace(/^[\s\-–—·:]+|[\s\-–—·:]+$/g, '')
}

// "S02E03 · Sex and the City", the title VLC shows for this file in the playlist.
export const episodeTitle = episode => {
  const show = showName(episode.path)
  if (episode.episode === undefined) return show || baseName(episode.path)
  const code = episodeLabel(episode)
  return show ? `${code} · ${show}` : code
}
