<template>
  <div ref="rootRef" class="relative inline-block">
    <!-- Icon-only mode: Circular trigger opening a frameless transparent child window centered directly on this button -->
    <template v-if="iconOnly">
      <button
        ref="triggerRef"
        type="button"
        :title="`${currentMeta.name}（点击展开悬浮轮盘，滚轮快速切换）`"
        :class="[
          size === 'lg' ? 'w-10 h-10' : 'w-8 h-8',
          open ? 'scale-105' : 'hover:scale-105',
        ]"
        class="rounded-full flex items-center justify-center border cursor-pointer transition-all duration-200 flex-shrink-0 select-none"
        :style="open
          ? 'background: var(--bg-card); border-color: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft), var(--shadow-card);'
          : 'background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);'"
        aria-haspopup="listbox"
        :aria-expanded="open"
        @click.stop="toggleNativeRadial"
        @wheel.prevent="handleWheelCycle"
      >
        <img
          v-if="currentMeta.iconSrc"
          :src="currentMeta.iconSrc"
          :alt="currentMeta.name"
          class="w-5 h-5 rounded-sm object-contain pointer-events-none transition-transform duration-300"
          :style="triggerSpinning ? 'transform: rotate(360deg) scale(1.12);' : undefined"
        >
        <span v-else class="text-xs font-semibold" style="color: var(--text-primary);">{{ currentMeta.name.slice(0, 2) }}</span>
      </button>
    </template>

    <!-- Standard capsule dropdown for Leaderboard / Discover Songlists -->
    <template v-else>
      <button
        type="button"
        :title="currentMeta.name"
        :class="size === 'lg' ? 'h-10 text-xs sm:text-sm' : 'h-8 text-xs'"
        class="px-3 gap-1.5 rounded-full font-medium flex items-center border cursor-pointer transition-all hover:opacity-90 whitespace-nowrap flex-shrink-0"
        style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary); box-shadow: var(--shadow-card);"
        aria-haspopup="listbox"
        :aria-expanded="open"
        @click.stop="open = !open"
      >
        <img
          v-if="currentMeta.iconSrc"
          :src="currentMeta.iconSrc"
          :alt="currentMeta.name"
          class="w-3.5 h-3.5 rounded-sm object-contain flex-shrink-0"
        >
        <span>{{ currentMeta.name }}</span>
        <span class="text-xs opacity-70" aria-hidden="true">▾</span>
      </button>

      <div
        v-if="open"
        class="absolute left-0 mt-2 w-44 rounded-2xl border p-1.5 z-30"
        style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-float);"
        role="listbox"
      >
        <button
          v-for="item in options"
          :key="item.id"
          type="button"
          role="option"
          :aria-selected="item.id === modelValue"
          class="w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
          :style="item.id === modelValue
            ? 'background: var(--accent-soft); color: var(--accent);'
            : 'background: transparent; color: var(--text-primary);'"
          @click.stop="select(item.id)"
        >
          <span class="flex items-center gap-2">
            <img v-if="item.iconSrc" :src="item.iconSrc" :alt="item.name" class="w-4 h-4 rounded-sm object-contain flex-shrink-0">
            <span>{{ item.name }}</span>
          </span>
          <Check v-if="item.id === modelValue" class="w-3.5 h-3.5" />
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { closeSourceDial, openSourceDial } from '@renderer/utils/ipc'
import { getSourceMeta, type SourceId, type SourceMeta } from '../sources'

const props = withDefaults(defineProps<{
  modelValue: SourceId
  sources: SourceId[]
  size?: 'md' | 'lg'
  iconOnly?: boolean
}>(), {
  size: 'md',
  iconOnly: false,
})

const emit = defineEmits<{
  'update:modelValue': [id: SourceId]
}>()

const open = ref(false)
const rootRef = ref<HTMLElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const triggerSpinning = ref(false)

let spinPopTimerId: ReturnType<typeof setTimeout> | null = null
const iconDataCache = new Map<string, string>()

const options = computed(() => props.sources.map((id: SourceId) => getSourceMeta(id)))
const currentMeta = computed(() => getSourceMeta(props.modelValue))

function fireTriggerSpin() {
  triggerSpinning.value = false
  if (spinPopTimerId !== null) clearTimeout(spinPopTimerId)
  void nextTick(() => {
    triggerSpinning.value = true
    spinPopTimerId = setTimeout(() => {
      triggerSpinning.value = false
      spinPopTimerId = null
    }, 340)
  })
}

async function toIconDataUrl(src?: string): Promise<string> {
  if (!src) return ''
  if (src.startsWith('data:')) return src
  const cached = iconDataCache.get(src)
  if (cached) return cached
  return new Promise<string>((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const size = 64
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.drawImage(img, 0, 0, size, size)
          const url = canvas.toDataURL('image/png')
          iconDataCache.set(src, url)
          resolve(url)
          return
        }
      } catch {}
      resolve('')
    }
    img.onerror = () => {
      resolve('')
    }
    img.src = src
  })
}

async function toggleNativeRadial() {
  if (open.value) {
    open.value = false
    void closeSourceDial()
    return
  }
  const el = triggerRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const cs = getComputedStyle(document.documentElement)
  const readVar = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback

  const resolvedOptions = await Promise.all(options.value.map(async(opt: SourceMeta) => ({
    id: opt.id,
    name: opt.name,
    iconDataUrl: await toIconDataUrl(opt.iconSrc),
  })))

  open.value = true
  try {
    const res = await openSourceDial({
      localCx: rect.left + rect.width / 2,
      localCy: rect.top + rect.height / 2,
      activeId: props.modelValue,
      options: resolvedOptions,
      isDark: document.documentElement.classList.contains('ur-dark'),
      accent: readVar('--accent', '#3898ec'),
      accentSoft: readVar('--accent-soft', 'rgba(56, 152, 236, 0.12)'),
      accentBorder: readVar('--accent-border', 'rgba(56, 152, 236, 0.30)'),
      bgCard: readVar('--bg-card', '#ffffff'),
      bgElevated: readVar('--bg-elevated', '#eef4fb'),
      borderSubtle: readVar('--border-subtle', 'rgba(15, 23, 42, 0.08)'),
      textPrimary: readVar('--text-primary', '#0f172a'),
    })
    open.value = false
    if (res.action === 'select' && res.id) {
      emit('update:modelValue', res.id as SourceId)
      fireTriggerSpin()
    }
  } catch {
    open.value = false
  }
}

function handleWheelCycle(e: Event) {
  if (!(e instanceof WheelEvent)) return
  if (props.sources.length <= 1 || e.deltaY === 0) return
  const curIdx = props.sources.indexOf(props.modelValue)
  const step = e.deltaY > 0 ? 1 : -1
  const nextIdx = (curIdx + step + props.sources.length) % props.sources.length
  const nextId = props.sources[nextIdx]
  if (nextId) {
    emit('update:modelValue', nextId)
    fireTriggerSpin()
  }
}

function select(id: SourceId) {
  open.value = false
  emit('update:modelValue', id)
}

function handleOutside(e: MouseEvent) {
  if (!props.iconOnly && !rootRef.value?.contains(e.target as Node)) open.value = false
}

onMounted(() => {
  document.addEventListener('click', handleOutside, true)
})

onBeforeUnmount(() => {
  if (spinPopTimerId !== null) clearTimeout(spinPopTimerId)
  if (props.iconOnly && open.value) void closeSourceDial()
  document.removeEventListener('click', handleOutside, true)
})
</script>
