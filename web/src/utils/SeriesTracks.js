import axios from 'axios'

import { tracksHost } from './Hosts'

// Audio and subtitle choice of each series, kept on the server and shared with the TV app.
export const loadSeriesTracks = hash =>
  axios
    .get(tracksHost(hash))
    .then(({ data }) => data || {})
    .catch(() => ({}))

export const saveSeriesTracks = (hash, tracks) => axios.post(tracksHost(hash), tracks).then(({ data }) => data)

// ffprobe streams of one kind, numbered from 1 like mpv's aid / sid.
export const episodeTracks = (streams, type) =>
  (streams || [])
    .filter(stream => stream.codec_type === type)
    .map((stream, i) => ({
      index: i + 1,
      lang: stream.tags?.language || '',
      title: stream.tags?.title || '',
      codec: stream.codec_name || '',
      channels: stream.channels || 0,
    }))

export const trackChoice = track => ({
  ...(track.lang && { lang: track.lang }),
  ...(track.title && { title: track.title }),
  index: track.index,
})

export const choiceMatches = (track, choice) =>
  !!choice &&
  !choice.off &&
  (choice.title
    ? choice.title === track.title && (!choice.lang || choice.lang === track.lang)
    : choice.index === track.index)

export const trackLabel = track =>
  [track.lang.toUpperCase(), track.title, `${track.codec.toUpperCase()}${track.channels ? ` ${track.channels}ch` : ''}`]
    .filter(Boolean)
    .join(' · ') || `#${track.index}`
