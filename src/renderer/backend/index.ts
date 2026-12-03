import { randomUUID } from 'node:crypto'
import { watch } from '@common/utils/vueTools'
import { LIST_IDS } from '@common/constants'
import * as player from '@renderer/core/player'
import { getLyricInfo } from '@renderer/core/music'
import * as library from '@renderer/store/list/action'
import { userLists } from '@renderer/store/list/state'
import { addTempPlayList, clearTempPlayeList, getList, removeTempPlayList } from '@renderer/store/player/action'
import { isPlay, musicInfo, playInfo, playMusicInfo, statusText, tempPlayList } from '@renderer/store/player/state'
import { playProgress } from '@renderer/store/player/playProgress'
import { lyric } from '@renderer/store/player/lyric'
import { isMute, volume } from '@renderer/store/player/volume'
import { playbackRate } from '@renderer/store/player/playbackRate'
import { listInfos as trackResults, search as findTracks, sources as trackSources } from '@renderer/store/search/music'
import { listInfos as playlistResults, search as findPlaylists, sources as playlistSources } from '@renderer/store/search/songlist'
import * as boards from '@renderer/store/leaderboard/action'
import { sources as boardSources } from '@renderer/store/leaderboard/state'
import * as playlists from '@renderer/store/songList/action'
import { listInfo as featuredPlaylists, sortList } from '@renderer/store/songList/state'
import * as downloads from '@renderer/store/download/action'
import { downloadList } from '@renderer/store/download/state'
import * as ipc from '@renderer/utils/ipc'
import { createLocalMusicInfo } from '@renderer/utils/music'
import { toOldMusicInfo } from '@renderer/utils'
import musicSdk from '@renderer/utils/musicSdk'
import { qualityList } from '@renderer/store'
import { setDialogHandler } from './dialog'
import { onNavigation } from './navigation'

type SearchSource = LX.OnlineSource | 'all'
type Track = LX.Music.MusicInfo | LX.Download.ListItem

interface Comment {
  id?: string | number | null
  text: string
  userName: string
  avatar?: string
  time?: number | string
  timeStr?: string
  likedCount?: number | null
  images?: string[]
  reply?: Comment[]
}

interface CommentPage {
  comments: Comment[]
  total: number
  maxPage: number
}

function snapshot<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function observe<T>(read: () => T, listener: (value: T) => void) {
  return watch(read, value => {
    listener(snapshot(value))
  }, { deep: true, immediate: true })
}

function readPlayer() {
  return {
    track: playMusicInfo.musicInfo,
    playlistId: playMusicInfo.listId,
    playing: isPlay.value,
    title: musicInfo.name,
    artist: musicInfo.singer,
    cover: musicInfo.pic,
    status: statusText.value,
    position: playProgress.nowPlayTime,
    duration: playProgress.maxPlayTime,
    volume: volume.value,
    muted: isMute.value,
    rate: playbackRate.value,
    lyric: { text: lyric.text, index: lyric.line, offset: lyric.offset },
  }
}

function pageResult<T>(items: T[], page: number, info?: { total: number, limit: number }) {
  return { items: snapshot(items), page, limit: info?.limit ?? 0, total: info?.total ?? 0 }
}

function uniqueComments(items: Comment[]): Comment[] {
  const seen = new Set<string>()
  return items.filter(item => {
    if (!item) return false
    if (item.id == null) return true
    const id = String(item.id)
    if (seen.has(id)) return false
    seen.add(id)
    return true
  }).map(item => item.reply?.length ? { ...item, reply: uniqueComments(item.reply) } : item)
}

async function getComments(track: LX.Music.MusicInfo, mode: 'latest' | 'hot' = 'latest', page = 1, limit = 20): Promise<CommentPage> {
  if (track.source === 'local') throw new Error('This track has no online comments.')
  const adapter = musicSdk[track.source]?.comment
  if (!adapter) throw new Error('This source does not support comments.')
  const info = toOldMusicInfo(track)
  for (let attempt = 1; ; attempt++) {
    try {
      const result: CommentPage = mode === 'hot'
        ? await adapter.getHotComment(info, page, limit)
        : await adapter.getComment(info, page, limit)
      return { ...result, comments: uniqueComments(result.comments ?? []) }
    } catch (error) {
      if (attempt === 3 || (error instanceof Error && error.message === '取消请求')) throw error
    }
  }
}

export const backend = {
  version: 1 as const,
  player: {
    getState: () => snapshot(readPlayer()),
    subscribe: (listener: (state: ReturnType<typeof readPlayer>) => void) => observe(readPlayer, listener),
    async playPlaylist(listId: string, index = 0) {
      const tracks = listId === LIST_IDS.DOWNLOAD ? await downloads.getDownloadList() : await library.getListMusics(listId)
      if (!Number.isInteger(index) || !tracks[index]) throw new RangeError('Track index is outside the playlist.')
      player.playList(listId, index)
    },
    async playTrack(track: Track) {
      const wasActive = playMusicInfo.musicInfo != null
      addTempPlayList([{ musicInfo: snapshot(track), listId: null, isTop: true }])
      if (wasActive) await player.playNext()
    },
    toggle: player.togglePlay,
    pause: player.pause,
    next: player.playNext,
    previous: player.playPrev,
    seek(seconds: number) {
      if (!Number.isFinite(seconds)) throw new RangeError('Playback position must be finite.')
      window.app_event.setProgress(Math.max(0, Math.min(seconds, playProgress.maxPlayTime)))
    },
    setVolume(level: number) {
      if (!Number.isFinite(level) || level < 0 || level > 1) throw new RangeError('Volume must be between 0 and 1.')
      window.app_event.setVolume(level)
    },
    setMuted(muted: boolean) {
      window.app_event.setVolumeIsMute(muted)
    },
    getLyrics: () => snapshot(lyric.lines.map(({ text, time, extendedLyrics }) => ({ text, time, extendedLyrics }))),
    getQueue: () => snapshot({ playlist: getList(playInfo.playerListId), later: tempPlayList }),
    enqueue(track: Track, first = false) {
      addTempPlayList([{ musicInfo: snapshot(track), listId: null, isTop: first }])
    },
    removeQueued(index: number) {
      if (Number.isInteger(index) && index >= 0 && index < tempPlayList.length) removeTempPlayList(index)
    },
    clearQueue: clearTempPlayeList,
  },
  library: {
    defaultId: LIST_IDS.DEFAULT,
    favoritesId: LIST_IDS.LOVE,
    getPlaylists: () => snapshot([
      { id: LIST_IDS.DEFAULT, name: window.i18n.t('list__name_default') },
      { id: LIST_IDS.LOVE, name: window.i18n.t('list__name_love') },
      ...userLists,
    ]),
    async getTracks(id: string) {
      return snapshot(await library.getListMusics(id))
    },
    async createPlaylist(name: string) {
      if (!name.trim()) throw new Error('A playlist name is required.')
      const id = `userlist_${randomUUID()}`
      await library.createUserList({ id, name: name.trim() })
      return id
    },
    updatePlaylists: library.updateUserList,
    removePlaylists: library.removeUserList,
    addTracks: library.addListMusics,
    async removeTracks(listId: string, ids: string[]) {
      await library.removeListMusics({ listId, ids })
    },
    readLocalTrack: createLocalMusicInfo,
    subscribe(listener: (listIds: string[]) => void) {
      window.app_event.on('myListUpdate', listener)
      return () => {
        window.app_event.off('myListUpdate', listener)
      }
    },
  },
  catalog: {
    sources: () => ({
      trackSearch: [...trackSources],
      playlistSearch: [...playlistSources],
      leaderboard: [...boardSources],
      quality: snapshot(qualityList.value),
    }),
    async searchTracks(text: string, source: SearchSource = 'all', page = 1) {
      if (!trackSources.includes(source)) throw new Error('This source does not support track search.')
      return pageResult(await findTracks(text.trim(), page, source), page, trackResults[source])
    },
    async searchPlaylists(text: string, source: SearchSource = 'all', page = 1) {
      if (!playlistSources.includes(source)) throw new Error('This source does not support playlist search.')
      return pageResult(await findPlaylists(text.trim(), page, source), page, playlistResults[source])
    },
    playlistTags: playlists.getTags,
    playlistSorts: (source: LX.OnlineSource) => snapshot(sortList[source] ?? []),
    async featuredPlaylists(source: LX.OnlineSource, tagId = '', sortId = '', page = 1) {
      await playlists.getAndSetList(source, tagId, sortId || sortList[source]?.[0]?.id || '', page)
      return pageResult(featuredPlaylists.list, page, featuredPlaylists)
    },
    playlistTracks: playlists.getListDetail,
    leaderboards: boards.getBoardsList,
    leaderboardTracks: boards.getListDetail,
    lyrics: getLyricInfo,
    comments: getComments,
  },
  downloads: {
    async list() {
      return snapshot(await downloads.getDownloadList())
    },
    enqueue: downloads.createDownloadTasks,
    async resume(ids: string[]) {
      await downloads.startDownloadTasks((await downloads.getDownloadList()).filter(task => ids.includes(task.id)))
    },
    async pause(ids: string[]) {
      await downloads.pauseDownloadTasks((await downloads.getDownloadList()).filter(task => ids.includes(task.id)))
    },
    remove: downloads.removeDownloadTasks,
    subscribe: (listener: (tasks: LX.Download.ListItem[]) => void) => observe(() => downloadList, listener),
  },
  desktop: {
    getSettings: ipc.getSetting,
    updateSettings: ipc.updateSetting,
    selectFiles: ipc.showSelectDialog,
    getSources: ipc.getUserApiList,
    importSource: ipc.importUserApi,
    removeSources: ipc.removeUserApi,
    minimize: ipc.minWindow,
    close: ipc.closeWindow,
    fullscreen: ipc.setFullScreen,
    onNavigation,
    setDialogHandler,
  },
}

export type LxBackend = typeof backend

declare global {
  interface Window {
    lxBackendReady: Promise<LxBackend>
  }
}
