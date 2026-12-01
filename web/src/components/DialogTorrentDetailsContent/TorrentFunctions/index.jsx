import axios from 'axios'
import { memo, useEffect, useMemo, useState } from 'react'
import { playlistTorrHost, torrentsHost, viewedHost } from 'utils/Hosts'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import { Button } from '@material-ui/core'
import {
  PlayArrow as PlayArrowIcon,
  SkipNext as SkipNextIcon,
  Replay as ReplayIcon,
  Launch as LaunchIcon,
  GetApp as GetAppIcon,
  FileCopy as FileCopyIcon,
  VisibilityOff as VisibilityOffIcon,
  Refresh as RefreshIcon,
  Audiotrack as AudiotrackIcon,
} from '@material-ui/icons'
import ptt from 'parse-torrent-title'
import { useTranslation } from 'react-i18next'
import { externalLink, useExternalMediaBase } from 'utils/MediaBase'
import { externalPlayerLink, openInExternalPlayer } from 'utils/Utils'
import { loadSeriesTracks } from 'utils/SeriesTracks'

import { episodeLabel, getEpisodes, resumePosition } from './episodes'
import TracksDialog from './TracksDialog'
import { ContinueBlock, ContinueButtons, ContinueButton, ContinueNote, SecondaryActions } from './style'

const fileName = path => path.split('\\').pop().split('/').pop()

const TorrentFunctions = memo(
  ({ hash, viewedFileList, lastPlayedId, playableFileList, name, title, setViewedFileList, stats }) => {
    const { t } = useTranslation()
    const mediaBase = useExternalMediaBase()

    const playlistName = encodeURIComponent(name || title || 'file')
    const fullPlaylistLink = `${playlistTorrHost()}/${playlistName}.m3u?link=${hash}&m3u`
    const playlistFrom = id => `${playlistTorrHost()}/${playlistName}.m3u?link=${hash}&index=${id}&m3u`
    const magnet = `magnet:?xt=urn:btih:${hash}&dn=${encodeURIComponent(name || title)}`

    const [tracks, setTracks] = useState({})
    const [tracksOpen, setTracksOpen] = useState(false)

    // VLC on iOS and IINA on macOS open the playlist directly; elsewhere the .m3u is downloaded.
    // IINA also gets the series' audio and subtitle choice.
    const launchLink = link => externalPlayerLink(externalLink(link, mediaBase).href, tracks) || link
    const hasExternalPlayer = !!externalPlayerLink('')
    // zFuse gets the playlist's first file, which needs the playlist loaded first.
    const onLaunch = link => event => {
      if (!hasExternalPlayer) return
      event.preventDefault()
      openInExternalPlayer(externalLink(link, mediaBase).href, tracks)
    }

    const episodes = useMemo(() => getEpisodes(playableFileList), [playableFileList])
    const isSeries = episodes.length > 1

    useEffect(() => {
      if (isSeries) loadSeriesTracks(hash).then(setTracks)
    }, [hash, isSeries])

    const viewed = useMemo(() => new Set(viewedFileList || []), [viewedFileList])
    const watchedCount = useMemo(() => episodes.filter(({ id }) => viewed.has(id)).length, [episodes, viewed])

    const lastViewedPosition = useMemo(
      () => resumePosition(episodes, viewedFileList, lastPlayedId),
      [episodes, viewedFileList, lastPlayedId],
    )

    const resumeEpisode = lastViewedPosition >= 0 ? episodes[lastViewedPosition] : null
    const nextEpisode = lastViewedPosition >= 0 ? episodes[lastViewedPosition + 1] : null
    const firstEpisode = episodes[0]

    const dropTorrent = () => axios.post(torrentsHost(), { action: 'drop', hash })
    const removeTorrentViews = () =>
      axios.post(viewedHost(), { action: 'rem', hash, file_index: -1 }).then(() => setViewedFileList())

    const resumeTitle = resumeEpisode && ptt.parse(fileName(resumeEpisode.path)).title

    return (
      <>
        {isSeries ? (
          <ContinueBlock>
            <ContinueButtons>
              {resumeEpisode ? (
                <>
                  <ContinueButton
                    as='a'
                    primary
                    href={launchLink(playlistFrom(resumeEpisode.id))}
                    onClick={onLaunch(playlistFrom(resumeEpisode.id))}
                  >
                    <PlayArrowIcon />
                    <span>{t('Continue')}</span>
                    <span className='episode'>{episodeLabel(resumeEpisode)}</span>
                  </ContinueButton>
                  {nextEpisode && (
                    <ContinueButton
                      as='a'
                      href={launchLink(playlistFrom(nextEpisode.id))}
                      onClick={onLaunch(playlistFrom(nextEpisode.id))}
                    >
                      <SkipNextIcon />
                      <span>{t('NextEpisode')}</span>
                      <span className='episode'>{episodeLabel(nextEpisode)}</span>
                    </ContinueButton>
                  )}
                  <ContinueButton
                    as='a'
                    href={launchLink(playlistFrom(firstEpisode.id))}
                    onClick={onLaunch(playlistFrom(firstEpisode.id))}
                  >
                    <ReplayIcon />
                    <span>{t('StartOver')}</span>
                  </ContinueButton>
                </>
              ) : (
                <ContinueButton
                  as='a'
                  primary
                  href={launchLink(playlistFrom(firstEpisode.id))}
                  onClick={onLaunch(playlistFrom(firstEpisode.id))}
                >
                  <PlayArrowIcon />
                  <span>{t('StartWatching')}</span>
                  <span className='episode'>{episodeLabel(firstEpisode)}</span>
                </ContinueButton>
              )}
            </ContinueButtons>

            <ContinueNote>
              {resumeEpisode ? (
                <>
                  {t('StoppedAt')} <strong>{episodeLabel(resumeEpisode)}</strong>
                  {resumeTitle && ` · ${resumeTitle}`}
                  {' · '}
                  {t('EpisodesWatched', { watched: watchedCount, total: episodes.length })}
                </>
              ) : (
                t('EpisodesTotal', { total: episodes.length })
              )}
              {!hasExternalPlayer && ` · ${t('PlaylistWillDownload')}`}
            </ContinueNote>
          </ContinueBlock>
        ) : (
          hasExternalPlayer && (
            <ContinueBlock>
              <ContinueButtons>
                <ContinueButton as='a' primary href={launchLink(fullPlaylistLink)} onClick={onLaunch(fullPlaylistLink)}>
                  <LaunchIcon />
                  <span>{t('OpenInPlayer')}</span>
                </ContinueButton>
              </ContinueButtons>
            </ContinueBlock>
          )
        )}

        {stats}

        <SecondaryActions>
          <Button component='a' href={fullPlaylistLink} variant='outlined' startIcon={<GetAppIcon />}>
            {t('DownloadPlaylist')}
          </Button>
          <CopyToClipboard text={magnet}>
            <Button variant='outlined' startIcon={<FileCopyIcon />}>
              {t('CopyHash')}
            </Button>
          </CopyToClipboard>
          {!!viewedFileList?.length && (
            <Button onClick={removeTorrentViews} variant='outlined' startIcon={<VisibilityOffIcon />}>
              {t('RemoveViews')}
            </Button>
          )}
          {isSeries && (
            <Button onClick={() => setTracksOpen(true)} variant='outlined' startIcon={<AudiotrackIcon />}>
              {t('AudioAndSubtitles')}
            </Button>
          )}
          <Button onClick={dropTorrent} variant='outlined' startIcon={<RefreshIcon />}>
            {t('DropTorrent')}
          </Button>
        </SecondaryActions>

        {isSeries && (
          <TracksDialog
            open={tracksOpen}
            onClose={() => setTracksOpen(false)}
            hash={hash}
            episodeId={(resumeEpisode || firstEpisode).id}
            tracks={tracks}
            onSaved={setTracks}
          />
        )}
      </>
    )
  },
)

export default TorrentFunctions
