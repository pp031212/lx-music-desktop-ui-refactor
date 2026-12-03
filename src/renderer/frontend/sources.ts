import allIcon from './icons/all.png'
import wyIcon from './icons/wangyiyun.png'
import txIcon from './icons/qq.png'
import kgIcon from './icons/kugou.png'
import kwIcon from './icons/kuwo.png'
import mgIcon from './icons/migu.png'

export type SourceId = LX.OnlineSource | 'all'

export interface SourceMeta {
  id: SourceId
  name: string
  short: string
  iconSrc?: string
}

export const SOURCE_META_MAP: Record<string, SourceMeta> = {
  all: { id: 'all', name: '聚合', short: '聚合', iconSrc: allIcon },
  wy: { id: 'wy', name: '网易云音乐', short: '网易', iconSrc: wyIcon },
  tx: { id: 'tx', name: 'QQ 音乐', short: 'QQ', iconSrc: txIcon },
  kg: { id: 'kg', name: '酷狗音乐', short: '酷狗', iconSrc: kgIcon },
  kw: { id: 'kw', name: '酷我音乐', short: '酷我', iconSrc: kwIcon },
  mg: { id: 'mg', name: '咪咕音乐', short: '咪咕', iconSrc: mgIcon },
}

export function getSourceMeta(id: string): SourceMeta {
  return SOURCE_META_MAP[id] ?? { id: id as SourceId, name: id.toUpperCase(), short: id.toUpperCase() }
}

export function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function unwrapTrack(track: LX.Music.MusicInfo | LX.Download.ListItem): LX.Music.MusicInfo {
  if ('progress' in track) return track.metadata.musicInfo
  return track
}

export function getQualityBadge(track: LX.Music.MusicInfo): string {
  if (track.source === 'local') return 'LOCAL'
  const q = track.meta._qualitys
  if (q.flac24bit) return 'HR'
  if (q.flac || q.ape || q.wav) return 'SQ'
  if (q['320k']) return 'HQ'
  return ''
}

const COVER_GRADIENTS = [
  'linear-gradient(135deg, #0f766e, #1d4ed8)',
  'linear-gradient(135deg, #f59e0b, #ea580c)',
  'linear-gradient(135deg, #10b981, #0d9488)',
  'linear-gradient(135deg, #2563eb, #4f46e5)',
  'linear-gradient(135deg, #0ea5e9, #10b981)',
  'linear-gradient(135deg, #7c3aed, #db2777)',
]

export function getCoverGradient(seed: string): string {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0
  }
  return COVER_GRADIENTS[Math.abs(hash) % COVER_GRADIENTS.length]
}

export function copyText(text: string): void {
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(text).catch(() => {
      fallbackCopy(text)
    })
  } else {
    fallbackCopy(text)
  }
}

function fallbackCopy(text: string): void {
  const ta = document.createElement('textarea')
  ta.value = text
  document.body.appendChild(ta)
  ta.select()
  try {
    document.execCommand('copy')
  } catch {}
  document.body.removeChild(ta)
}
