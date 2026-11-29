import axios from 'axios'
import { useEffect, useState } from 'react'
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from '@material-ui/core'
import { useTranslation } from 'react-i18next'
import { ffpHost } from 'utils/Hosts'
import { choiceMatches, episodeTracks, saveSeriesTracks, trackChoice, trackLabel } from 'utils/SeriesTracks'

const DEFAULT = 'default'
const OFF = 'off'

const selectedValue = (list, choice, allowOff) => {
  if (allowOff && choice?.off) return OFF
  const track = list.find(t => choiceMatches(t, choice))
  return track ? String(track.index) : DEFAULT
}

const choiceOf = (list, value) => {
  if (value === OFF) return { off: true }
  const track = list.find(t => String(t.index) === value)
  return track ? trackChoice(track) : undefined
}

// Audio and subtitle choice of a series; tracks are read from the episode Continue plays.
export default function TracksDialog({ open, onClose, hash, episodeId, tracks, onSaved }) {
  const { t } = useTranslation()
  const [streams, setStreams] = useState(null)
  const [failed, setFailed] = useState(false)
  const [audio, setAudio] = useState(DEFAULT)
  const [sub, setSub] = useState(DEFAULT)

  useEffect(() => {
    if (!open) return
    setStreams(null)
    setFailed(false)
    axios
      .get(ffpHost(hash, episodeId))
      .then(({ data }) => {
        const list = data?.streams || []
        setStreams(list)
        setAudio(selectedValue(episodeTracks(list, 'audio'), tracks?.audio, false))
        setSub(selectedValue(episodeTracks(list, 'subtitle'), tracks?.sub, true))
      })
      .catch(() => setFailed(true))
  }, [open, hash, episodeId, tracks])

  const audioTracks = episodeTracks(streams, 'audio')
  const subTracks = episodeTracks(streams, 'subtitle')

  const save = () => {
    const chosen = {
      audio: choiceOf(audioTracks, audio),
      sub: subTracks.length ? choiceOf(subTracks, sub) : tracks?.sub,
    }
    saveSeriesTracks(hash, chosen).then(() => {
      onSaved(chosen)
      onClose()
    })
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogTitle>{t('AudioAndSubtitles')}</DialogTitle>
      <DialogContent>
        {failed && <Typography color='error'>{t('TracksReadError')}</Typography>}
        {!failed && !streams && <CircularProgress size={28} />}
        {streams && (
          <>
            <Typography variant='subtitle2' color='primary'>
              {t('Audio')}
            </Typography>
            <RadioGroup value={audio} onChange={e => setAudio(e.target.value)}>
              <FormControlLabel value={DEFAULT} control={<Radio />} label={t('TrackPlayerDefault')} />
              {audioTracks.map(track => (
                <FormControlLabel key={track.index} value={String(track.index)} control={<Radio />} label={trackLabel(track)} />
              ))}
            </RadioGroup>
            {!!subTracks.length && (
              <>
                <Typography variant='subtitle2' color='primary' style={{ marginTop: 12 }}>
                  {t('Subtitles')}
                </Typography>
                <RadioGroup value={sub} onChange={e => setSub(e.target.value)}>
                  <FormControlLabel value={DEFAULT} control={<Radio />} label={t('TrackPlayerDefault')} />
                  <FormControlLabel value={OFF} control={<Radio />} label={t('TrackOff')} />
                  {subTracks.map(track => (
                    <FormControlLabel key={track.index} value={String(track.index)} control={<Radio />} label={trackLabel(track)} />
                  ))}
                </RadioGroup>
              </>
            )}
            <Typography variant='caption' color='textSecondary'>
              {t('TracksHint')}
            </Typography>
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('Cancel')}</Button>
        <Button onClick={save} color='primary' variant='contained' disabled={!streams}>
          {t('Save')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
