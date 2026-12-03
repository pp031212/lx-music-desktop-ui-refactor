import { reactive } from 'vue'
import { getPicUrl } from '@renderer/core/music/online'

const coverCache = reactive<Record<string, string>>({})
const inFlightOrDone = new Set<string>()
const queue: LX.Music.MusicInfoOnline[] = []
let activeCount = 0
const MAX_CONCURRENCY = 3

function pumpQueue() {
  while (activeCount < MAX_CONCURRENCY && queue.length > 0) {
    const song = queue.shift()
    if (!song) break
    activeCount++
    const plain = JSON.parse(JSON.stringify(song)) as LX.Music.MusicInfoOnline
    void getPicUrl({
      musicInfo: plain,
      listId: null,
      isRefresh: false,
      allowToggleSource: false,
    }).then((url) => {
      if (url) coverCache[song.id] = url
    }).catch(() => {
      // Keep fallback letter tile silently on network/source failure
    }).finally(() => {
      activeCount--
      pumpQueue()
    })
  }
}

export function getCachedCover(song: LX.Music.MusicInfo): string {
  if (song.meta?.picUrl) return song.meta.picUrl
  return coverCache[song.id] ?? ''
}

export function requestLazyCover(song: LX.Music.MusicInfo) {
  if (song.source === 'local') return
  if (song.meta?.picUrl) return
  if (coverCache[song.id] || inFlightOrDone.has(song.id)) return
  inFlightOrDone.add(song.id)
  queue.push(song)
  pumpQueue()
}
