import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { viewedHost } from 'utils/Hosts'
import { useTranslation } from 'react-i18next'
import TorrentCard from 'components/TorrentCard'
import CircularProgress from '@material-ui/core/CircularProgress'
import SearchIcon from '@material-ui/icons/Search'
import { TorrentListWrapper, TorrentGrid, CenteredGrid } from 'components/App/style'
import { TORRENT_CATEGORIES } from 'components/categories'

import NoServerConnection from './NoServerConnection'
import AddFirstTorrent from './AddFirstTorrent'
import { ListToolbar, SearchField, CategoryChips, CategoryChip } from './style'

export default function TorrentList({ isOffline, isLoading, sortABC, torrents, sortCategory, setSortCategory }) {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const [viewedByHash, setViewedByHash] = useState({})

  // Viewed marks of all torrents for the cards' Continue button. Refreshed when the page
  // comes back into view, e.g. after watching in VLC.
  useEffect(() => {
    const load = () =>
      axios.post(viewedHost(), { action: 'list' }).then(
        ({ data }) => {
          const byHash = {}
          ;(Array.isArray(data) ? data : []).forEach(({ hash, file_index: id, last }) => {
            const entry = byHash[hash] || (byHash[hash] = { ids: [], last: undefined })
            entry.ids.push(id)
            if (last) entry.last = id
          })
          setViewedByHash(byHash)
        },
        () => {},
      )
    const onVisible = () => document.visibilityState === 'visible' && load()
    load()
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])
  const sortedTorrents = useMemo(() => {
    if (!torrents) return []
    const query = search.trim().toLowerCase()
    const filtered = torrents.filter(
      torrent =>
        (sortCategory === 'all' || torrent.category === sortCategory) &&
        (!query || [torrent.title, torrent.name].some(name => (name || '').toLowerCase().includes(query))),
    )

    if (sortABC) {
      return [...filtered].sort((a, b) => (a.title || '').localeCompare(b.title || '') || a.hash.localeCompare(b.hash))
    }

    // Default: keep API order but stabilize by hash to prevent jumping
    return [...filtered].sort((a, b) => {
      const tsA = a.timestamp || 0
      const tsB = b.timestamp || 0
      if (tsA !== tsB) return tsB - tsA
      return a.hash.localeCompare(b.hash)
    })
  }, [torrents, sortCategory, sortABC, search])

  const categoryCounts = useMemo(() => {
    const counts = { all: torrents?.length || 0 }
    ;(torrents || []).forEach(({ category }) => {
      const key = category || ''
      counts[key] = (counts[key] || 0) + 1
    })
    return counts
  }, [torrents])

  const chips = [
    { key: 'all', name: 'All' },
    ...TORRENT_CATEGORIES.map(({ key, name }) => ({ key, name })),
    { key: '', name: 'Uncategorized' },
  ].filter(({ key }) => key === 'all' || key === sortCategory || categoryCounts[key])

  if (isLoading || isOffline || !torrents?.length) {
    return (
      <CenteredGrid>
        {isOffline ? (
          <NoServerConnection />
        ) : isLoading ? (
          <CircularProgress color='secondary' />
        ) : (
          !torrents.length && <AddFirstTorrent />
        )}
      </CenteredGrid>
    )
  }

  return (
    <TorrentListWrapper>
      <ListToolbar>
        <SearchField>
          <SearchIcon />
          <input
            id='torrent-search'
            type='search'
            placeholder={t('Search')}
            aria-label={t('Search')}
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </SearchField>

        {chips.length > 2 && setSortCategory && (
          <CategoryChips role='tablist'>
            {chips.map(({ key, name }) => (
              <CategoryChip
                key={key || 'uncategorized'}
                type='button'
                role='tab'
                aria-selected={sortCategory === key}
                active={sortCategory === key}
                onClick={() => setSortCategory(key)}
              >
                {t(name)}
                <span className='count'>{categoryCounts[key] || 0}</span>
              </CategoryChip>
            ))}
          </CategoryChips>
        )}
      </ListToolbar>

      <TorrentGrid>
        {sortedTorrents.map(torrent => (
          <TorrentCard key={torrent.hash} torrent={torrent} viewed={viewedByHash[torrent.hash]} />
        ))}
      </TorrentGrid>
    </TorrentListWrapper>
  )
}
