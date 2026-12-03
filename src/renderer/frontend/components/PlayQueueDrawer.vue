<template>
  <div v-if="open" class="no-drag fixed inset-0 bg-black/35 z-[52]" style="-webkit-app-region: no-drag;" @click="emit('update:open', false)" />
  <aside
    class="no-drag fixed top-0 right-0 bottom-0 w-80 sm:w-96 z-[53] border-l flex flex-col shadow-2xl transition-transform duration-300"
    :class="open ? 'translate-x-0' : 'translate-x-full pointer-events-none'"
    style="background: var(--bg-sidebar); border-color: var(--border-subtle); -webkit-app-region: no-drag;"
  >
    <div class="h-14 px-5 flex items-center justify-between border-b flex-shrink-0" style="border-color: var(--border-subtle);">
      <div class="flex items-center gap-2">
        <h3 class="font-semibold text-sm">播放队列</h3>
        <span class="text-xs px-2 py-0.5 rounded-full tabular-nums" style="background: var(--bg-elevated); color: var(--text-secondary);">
          {{ totalCount }} 首
        </span>
      </div>
      <div class="flex items-center gap-1">
        <button
          v-if="later.length"
          type="button"
          class="text-xs px-2.5 py-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
          style="color: var(--text-secondary);"
          @click="emit('clear-later')"
        >
          清空插队
        </button>
        <button
          type="button"
          class="no-drag w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          style="color: var(--text-secondary); -webkit-app-region: no-drag;"
          @click.stop="emit('update:open', false)"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-3 space-y-3">
      <div v-if="later.length" class="space-y-1">
        <div class="px-2 text-[11px] font-semibold uppercase tracking-wider" style="color: var(--text-muted);">稍后播放 ({{ later.length }})</div>
        <div
          v-for="(item, idx) in props.later"
          :key="`later_${String(idx)}`"
          class="p-2.5 rounded-xl flex items-center justify-between gap-2 hover:bg-black/5 dark:hover:bg-white/5"
        >
          <div class="min-w-0 flex-1">
            <div class="text-xs font-medium truncate" style="color: var(--text-primary);">{{ unwrapTrack(item.musicInfo).name }}</div>
            <div class="text-[11px] truncate" style="color: var(--text-secondary);">{{ unwrapTrack(item.musicInfo).singer }}</div>
          </div>
          <button
            type="button"
            class="w-6 h-6 rounded-md flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10"
            style="color: var(--text-muted);"
            @click="emit('remove-later', Number(idx))"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div v-if="playlist.length" class="space-y-1">
        <div class="px-2 text-[11px] font-semibold uppercase tracking-wider" style="color: var(--text-muted);">当前列表 ({{ playlist.length }})</div>
        <button
          v-for="(raw, idx) in props.playlist"
          :key="unwrapTrack(raw).id + '_' + String(idx)"
          type="button"
          class="w-full p-2.5 rounded-xl flex items-center gap-3 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          :style="unwrapTrack(raw).id === currentSongId ? 'background: var(--accent-soft);' : 'background: transparent;'"
          @click="emit('play-index', Number(idx))"
        >
          <div
            class="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden"
            :style="{ background: getCoverGradient(unwrapTrack(raw).id) }"
          >
            <img v-if="unwrapTrack(raw).meta.picUrl" :src="unwrapTrack(raw).meta.picUrl" alt="" class="w-full h-full object-cover">
            <span v-else>{{ unwrapTrack(raw).name.slice(0, 1) }}</span>
          </div>
          <div class="min-w-0 flex-1">
            <div
              class="text-xs sm:text-sm font-medium truncate"
              :style="unwrapTrack(raw).id === currentSongId ? 'color: var(--accent);' : 'color: var(--text-primary);'"
            >
              {{ unwrapTrack(raw).name }}
            </div>
            <div class="text-[11px] truncate" style="color: var(--text-secondary);">{{ unwrapTrack(raw).singer }}</div>
          </div>
          <span class="text-[11px] tabular-nums" style="color: var(--text-muted);">{{ unwrapTrack(raw).interval || '--:--' }}</span>
        </button>
      </div>

      <div v-if="!later.length && !playlist.length" class="py-12 text-center text-xs" style="color: var(--text-muted);">
        播放队列为空
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { computed } from 'vue'
import { getCoverGradient, unwrapTrack } from '../sources'

const props = defineProps<{
  open: boolean
  playlist: Array<LX.Music.MusicInfo | LX.Download.ListItem>
  later: Array<{ musicInfo: LX.Music.MusicInfo | LX.Download.ListItem }>
  currentSongId: string
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'play-index', index: number): void
  (e: 'remove-later', index: number): void
  (e: 'clear-later'): void
}>()

const totalCount = computed(() => props.playlist.length + props.later.length)
</script>
