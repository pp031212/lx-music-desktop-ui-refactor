<template>
  <div v-if="!songs.length" class="py-16 text-center">
    <p class="text-sm font-medium" style="color: var(--text-secondary);">{{ emptyText }}</p>
    <p v-if="emptyHint" class="text-xs mt-1" style="color: var(--text-muted);">{{ emptyHint }}</p>
  </div>

  <div v-else>
    <div ref="rowsContainerRef" class="space-y-0.5">
      <div
        v-for="(song, idx) in props.songs"
        :key="song.id"
        :data-cover-idx="idx"
        :data-song-id="song.id"
        :draggable="sortable && !batchMode"
        class="relative group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer hover:bg-black/[0.035] dark:hover:bg-white/[0.04]"
        :class="[
          dragFromIndex === idx ? 'opacity-40 scale-[0.99]' : '',
          sortable && !batchMode ? 'active:cursor-grabbing' : '',
        ]"
        :style="song.id === highlightedSongId ? 'background: var(--accent-soft); box-shadow: inset 0 0 0 1.5px var(--accent);' : ((batchMode && selectedIds.includes(song.id)) || song.id === currentSongId ? 'background: var(--accent-soft);' : 'background: transparent;')"
        @click="handleRowClick(song, Number(idx), $event)"
        @contextmenu.prevent="openMenuAtCursor(song, $event)"
        @dragstart="onDragStart(Number(idx), $event)"
        @dragover.prevent="onDragOver(Number(idx), $event)"
        @drop.prevent="onDrop(Number(idx))"
        @dragend="onDragEnd"
      >
        <!-- Crisp emerald drop-position indicator line -->
        <div
          v-if="dragFromIndex !== null && dragOverIndex === idx && dragFromIndex !== idx"
          class="pointer-events-none absolute inset-x-2 h-[2px] rounded-full z-20 flex items-center"
          :class="dragDropPosition === 'before' ? '-top-[1px]' : '-bottom-[1px]'"
          style="background: var(--accent);"
        >
          <span class="w-2 h-2 rounded-full -ml-1" style="background: var(--accent);" />
        </div>

        <div class="flex-[1.35] flex items-center gap-3 min-w-0 pr-2">
          <input
            v-if="batchMode"
            type="checkbox"
            :checked="selectedIds.includes(song.id)"
            class="w-4 h-4 rounded cursor-pointer flex-shrink-0"
            @click.stop="handleCheckboxClick(song, Number(idx), $event)"
          >
          <div
            v-else
            class="w-6 text-center flex-shrink-0 text-xs font-medium tabular-nums flex items-center justify-center"
            :style="song.id === currentSongId ? 'color: var(--accent);' : 'color: var(--text-muted);'"
          >
            <template v-if="sortable">
              <GripVertical class="hidden group-hover:block w-4 h-4 cursor-grab opacity-70" />
              <span v-if="song.id === currentSongId && isPlaying" class="inline-flex group-hover:hidden items-end gap-0.5 h-3.5">
                <span class="w-0.5 rounded-full eq-bar-1" style="background: var(--accent);" />
                <span class="w-0.5 rounded-full eq-bar-2" style="background: var(--accent);" />
                <span class="w-0.5 rounded-full eq-bar-3" style="background: var(--accent);" />
              </span>
              <span v-else class="group-hover:hidden">{{ String(Number(idx) + 1).padStart(2, '0') }}</span>
            </template>
            <template v-else>
              <span v-if="song.id === currentSongId && isPlaying" class="inline-flex items-end gap-0.5 h-3.5">
                <span class="w-0.5 rounded-full eq-bar-1" style="background: var(--accent);" />
                <span class="w-0.5 rounded-full eq-bar-2" style="background: var(--accent);" />
                <span class="w-0.5 rounded-full eq-bar-3" style="background: var(--accent);" />
              </span>
              <span v-else>{{ String(Number(idx) + 1).padStart(2, '0') }}</span>
            </template>
          </div>

          <div
            class="w-9 h-9 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center text-white text-xs font-bold shadow-sm"
            :style="!getCachedCover(song) ? { background: getCoverGradient(song.id) } : undefined"
          >
            <img v-if="getCachedCover(song)" :src="getCachedCover(song)" alt="" loading="lazy" class="w-full h-full object-cover pointer-events-none">
            <span v-else>{{ song.name.slice(0, 1) }}</span>
          </div>

          <div class="min-w-0">
            <div
              class="font-medium truncate"
              :title="song.name"
              :style="song.id === currentSongId ? 'color: var(--accent);' : 'color: var(--text-primary);'"
            >
              {{ song.name }}
            </div>
            <div class="text-xs truncate" :title="song.singer" style="color: var(--text-secondary);">{{ song.singer }}</div>
          </div>
        </div>

        <div class="hidden sm:block flex-1 text-xs truncate pr-2 min-w-0" :title="song.meta.albumName || ''" style="color: var(--text-secondary);">
          {{ song.meta.albumName || '—' }}
        </div>

        <div class="w-14 flex items-center justify-end gap-1.5 flex-shrink-0">
          <img
            v-if="showSource && getSourceMeta(song.source).iconSrc"
            :src="getSourceMeta(song.source).iconSrc"
            :alt="getSourceMeta(song.source).name"
            :title="getSourceMeta(song.source).name"
            class="w-4 h-4 rounded-sm object-contain flex-shrink-0"
          >
          <span
            v-if="getQualityBadge(song)"
            class="text-[10px] font-semibold px-1.5 py-0.5 rounded border"
            style="border-color: var(--accent-border); color: var(--accent);"
          >
            {{ getQualityBadge(song) }}
          </span>
        </div>

        <!-- Clean, spacious action cluster: Favorite Heart + More (...) Menu + Duration -->
        <div class="flex items-center justify-end gap-1.5 flex-shrink-0">
          <button
            type="button"
            title="喜欢"
            class="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
            :style="favoriteIds.has(song.id) ? 'color: #f43f5e;' : 'color: var(--text-muted);'"
            @click.stop="emit('toggle-like', song)"
          >
            <Heart class="w-4 h-4 transition-transform" :class="favoriteIds.has(song.id) ? 'fill-current ur-heart-pop' : ''" />
          </button>
          <button
            type="button"
            title="更多操作"
            class="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
            :class="menuSong?.id === song.id ? 'opacity-100 bg-black/10 dark:bg-white/10' : 'opacity-0 group-hover:opacity-100'"
            style="color: var(--text-secondary);"
            @click.stop="openMenuAtButton(song, $event)"
          >
            <MoreHorizontal class="w-4 h-4" />
          </button>
          <span class="text-xs tabular-nums ml-1 w-10 text-right flex-shrink-0" style="color: var(--text-muted);">
            {{ song.interval || '--:--' }}
          </span>
        </div>
      </div>
    </div>

    <!-- Floating Row Action Menu (triggered by "..." button or right-click) -->
    <Teleport to="body">
      <div
        v-if="menuSong"
        ref="menuRef"
        class="fixed z-[70] w-44 rounded-xl border p-1.5 space-y-0.5 shadow-xl select-none"
        :style="{
          left: `${menuPos.x}px`,
          top: `${menuPos.y}px`,
          background: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-float)',
        }"
        @click.stop
      >
        <button
          type="button"
          class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-primary);"
          @click="triggerMenuAction('play-later')"
        >
          <ListEnd class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--text-secondary);" />
          <span>稍后播放</span>
        </button>
        <button
          type="button"
          class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-primary);"
          @click="triggerMenuAction('add-to-playlist')"
        >
          <ListPlus class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--text-secondary);" />
          <span>添加到歌单</span>
        </button>
        <button
          v-if="menuSong.source !== 'local'"
          type="button"
          class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-primary);"
          @click="triggerMenuAction('download')"
        >
          <Download class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--text-secondary);" />
          <span>下载歌曲</span>
        </button>
        <button
          type="button"
          class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-primary);"
          @click="triggerMenuAction('copy-info')"
        >
          <Copy class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--text-secondary);" />
          <span>复制歌曲信息</span>
        </button>
        <button
          v-if="longPressBatch && !batchMode"
          type="button"
          class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-primary);"
          @click="triggerMenuAction('enter-batch')"
        >
          <CheckSquare class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--text-secondary);" />
          <span>批量选择</span>
        </button>
        <template v-if="removable">
          <div class="my-1 border-t" style="border-color: var(--border-subtle);" />
          <button
            type="button"
            class="w-full px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-2.5 cursor-pointer transition-colors hover:bg-rose-500/10 text-rose-500"
            @click="triggerMenuAction('remove')"
          >
            <Trash2 class="w-3.5 h-3.5 flex-shrink-0" />
            <span>从当前歌单移除</span>
          </button>
        </template>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { Heart, MoreHorizontal, ListEnd, ListPlus, Download, Copy, Trash2, GripVertical, CheckSquare } from 'lucide-vue-next'
import { nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { copyText, getCoverGradient, getQualityBadge, getSourceMeta } from '../sources'
import { getCachedCover, requestLazyCover } from '../coverLoader'

const props = withDefaults(defineProps<{
  songs: LX.Music.MusicInfo[]
  currentSongId?: string
  highlightedSongId?: string
  isPlaying?: boolean
  favoriteIds: Set<string>
  showSource?: boolean
  batchMode?: boolean
  longPressBatch?: boolean
  removable?: boolean
  sortable?: boolean
  selectedIds?: string[]
  emptyText?: string
  emptyHint?: string
}>(), {
  currentSongId: '',
  highlightedSongId: '',
  isPlaying: false,
  showSource: false,
  batchMode: false,
  longPressBatch: false,
  removable: false,
  sortable: false,
  selectedIds: () => [],
  emptyText: '暂无歌曲',
  emptyHint: '',
})

const emit = defineEmits<{
  (e: 'play', song: LX.Music.MusicInfo, index: number): void
  (e: 'toggle-like', song: LX.Music.MusicInfo): void
  (e: 'download', song: LX.Music.MusicInfo): void
  (e: 'play-later', song: LX.Music.MusicInfo): void
  (e: 'add-to-playlist', song: LX.Music.MusicInfo): void
  (e: 'remove', song: LX.Music.MusicInfo): void
  (e: 'reorder', fromIndex: number, toIndex: number): void
  (e: 'toggle-select', id: string): void
  (e: 'enter-batch', id: string): void
  (e: 'set-selected-ids', ids: string[]): void
  (e: 'select-all'): void
  (e: 'exit-batch'): void
  (e: 'notify', msg: string): void
}>()

const dragFromIndex = ref<number | null>(null)
const dragOverIndex = ref<number | null>(null)
const dragDropPosition = ref<'before' | 'after'>('before')

const menuSong = ref<LX.Music.MusicInfo | null>(null)
const menuRef = ref<HTMLElement | null>(null)
const menuPos = reactive({ x: 0, y: 0 })

function closeMenu() {
  menuSong.value = null
}

function positionMenu(anchorX: number, anchorY: number) {
  const menuW = 180
  const menuH = (props.removable ? 216 : 172) + (props.longPressBatch && !props.batchMode ? 36 : 0)
  const x = Math.max(8, Math.min(anchorX, window.innerWidth - menuW - 8))
  const y = anchorY + menuH > window.innerHeight - 12
    ? Math.max(8, anchorY - menuH - 6)
    : anchorY
  menuPos.x = x
  menuPos.y = y
}

function openMenuAtButton(song: LX.Music.MusicInfo, e: MouseEvent) {
  if (menuSong.value?.id === song.id) {
    closeMenu()
    return
  }
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  positionMenu(rect.right - 176, rect.bottom + 6)
  menuSong.value = song
}

function openMenuAtCursor(song: LX.Music.MusicInfo, e: MouseEvent) {
  positionMenu(e.clientX, e.clientY + 4)
  menuSong.value = song
}

const lastAnchorIndex = ref<number | null>(null)

function selectRangeTo(index: number) {
  const anchor = lastAnchorIndex.value ?? index
  const start = Math.min(anchor, index)
  const end = Math.max(anchor, index)
  const nextSet = new Set(props.batchMode ? props.selectedIds : [])
  for (let i = start; i <= end; i++) {
    const item = props.songs[i]
    if (item) nextSet.add(item.id)
  }
  emit('set-selected-ids', Array.from(nextSet))
  lastAnchorIndex.value = index
}

function triggerMenuAction(action: 'play-later' | 'add-to-playlist' | 'download' | 'copy-info' | 'enter-batch' | 'remove') {
  const target = menuSong.value
  closeMenu()
  if (!target) return
  if (action === 'play-later') emit('play-later', target)
  else if (action === 'add-to-playlist') emit('add-to-playlist', target)
  else if (action === 'download') emit('download', target)
  else if (action === 'copy-info') {
    const info = target.singer ? `${target.name} - ${target.singer}` : target.name
    copyText(info)
    emit('notify', `已复制：${info}`)
  } else if (action === 'enter-batch') {
    const idx = props.songs.findIndex((song: LX.Music.MusicInfo) => song.id === target.id)
    lastAnchorIndex.value = idx >= 0 ? idx : null
    emit('enter-batch', target.id)
  } else if (action === 'remove') emit('remove', target)
}

function handleCheckboxClick(song: LX.Music.MusicInfo, index: number, e: MouseEvent) {
  if (e.shiftKey && lastAnchorIndex.value !== null) {
    selectRangeTo(index)
    return
  }
  lastAnchorIndex.value = index
  emit('toggle-select', song.id)
}

function handleRowClick(song: LX.Music.MusicInfo, index: number, e: MouseEvent) {
  const target = e.target as HTMLElement | null
  if (target?.closest('button, input')) return
  closeMenu()

  if (props.longPressBatch) {
    if (props.batchMode) {
      if (e.shiftKey && lastAnchorIndex.value !== null) {
        selectRangeTo(index)
      } else {
        lastAnchorIndex.value = index
        emit('toggle-select', song.id)
      }
      return
    }
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      lastAnchorIndex.value = index
      emit('enter-batch', song.id)
      return
    }
    if (e.shiftKey) {
      e.preventDefault()
      selectRangeTo(index)
      return
    }
  }

  lastAnchorIndex.value = index
  emit('play', song, index)
}

function onDragStart(idx: number, e: DragEvent) {
  if (!props.sortable || props.batchMode) return
  closeMenu()
  dragFromIndex.value = idx
  dragOverIndex.value = idx
  if (e.dataTransfer) {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(idx))
  }
}

function onDragOver(idx: number, e: DragEvent) {
  if (!props.sortable || props.batchMode || dragFromIndex.value === null) return
  const target = e.currentTarget as HTMLElement | null
  if (target) {
    const rect = target.getBoundingClientRect()
    dragDropPosition.value = e.clientY - rect.top > rect.height / 2 ? 'after' : 'before'
  }
  dragOverIndex.value = idx
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'
}

function onDrop(idx: number) {
  if (!props.sortable || props.batchMode || dragFromIndex.value === null) return
  const from = dragFromIndex.value
  let to = dragDropPosition.value === 'after' ? idx + 1 : idx
  if (from < to) to -= 1
  onDragEnd()
  if (to !== from && to >= 0 && to < props.songs.length) {
    emit('reorder', from, to)
  }
}

function onDragEnd() {
  dragFromIndex.value = null
  dragOverIndex.value = null
}

function handleGlobalOutsideClick(e: MouseEvent) {
  if (!menuSong.value) return
  if (menuRef.value?.contains(e.target as Node)) return
  closeMenu()
}

function handleGlobalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    if (menuSong.value) {
      closeMenu()
      return
    }
    if (props.batchMode) {
      emit('exit-batch')
    }
    return
  }
  if (props.batchMode && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
    const active = document.activeElement as HTMLElement | null
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT' || active.isContentEditable)) {
      return
    }
    e.preventDefault()
    emit('select-all')
  }
}

const rowsContainerRef = ref<HTMLElement | null>(null)
let coverObserver: IntersectionObserver | null = null

function observeVisibleRows() {
  if (coverObserver) {
    coverObserver.disconnect()
    coverObserver = null
  }
  const container = rowsContainerRef.value
  if (!container || typeof IntersectionObserver === 'undefined') return
  coverObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const idxAttr = (entry.target as HTMLElement).dataset.coverIdx
      const idx = idxAttr != null ? Number(idxAttr) : -1
      const song = props.songs[idx]
      if (song && !getCachedCover(song)) {
        requestLazyCover(song)
      }
      coverObserver?.unobserve(entry.target)
    }
  }, { rootMargin: '120px 0px' })

  const nodes = container.querySelectorAll('[data-cover-idx]')
  nodes.forEach((el) => {
    const idxAttr = (el as HTMLElement).dataset.coverIdx
    const idx = idxAttr != null ? Number(idxAttr) : -1
    const song = props.songs[idx]
    if (song && song.source !== 'local' && !getCachedCover(song)) {
      coverObserver?.observe(el)
    }
  })
}

watch(() => props.songs, () => {
  closeMenu()
  lastAnchorIndex.value = null
  void nextTick(observeVisibleRows)
})

watch(() => props.batchMode, (active) => {
  if (!active) lastAnchorIndex.value = null
})

onMounted(() => {
  document.addEventListener('click', handleGlobalOutsideClick, true)
  window.addEventListener('keydown', handleGlobalKeydown)
  window.addEventListener('scroll', closeMenu, true)
  void nextTick(observeVisibleRows)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleGlobalOutsideClick, true)
  window.removeEventListener('keydown', handleGlobalKeydown)
  window.removeEventListener('scroll', closeMenu, true)
  coverObserver?.disconnect()
  coverObserver = null
})
</script>
