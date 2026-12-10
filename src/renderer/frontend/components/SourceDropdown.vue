<template>
  <div ref="rootRef" class="relative inline-block">
    <!-- Icon-only mode: Circular trigger with sleek horizontal frosted-glass micro-capsule -->
    <template v-if="iconOnly">
      <button
        type="button"
        :title="`${currentMeta.name}（点击展开平台胶囊，滚轮快速切换）`"
        :class="[
          size === 'lg' ? 'w-10 h-10' : 'w-8 h-8',
          open ? 'scale-[1.03]' : 'hover:scale-105',
        ]"
        class="relative rounded-full flex items-center justify-center border cursor-pointer transition-all duration-200 flex-shrink-0 select-none"
        :style="open
          ? 'background: var(--bg-card); border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft), var(--shadow-card);'
          : 'background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);'"
        aria-haspopup="listbox"
        :aria-expanded="open"
        @click.stop="toggleCapsule"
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

        <span
          class="pointer-events-none absolute right-0 bottom-0 w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-transform duration-200"
          :class="open ? 'rotate-180' : ''"
          :style="open
            ? 'background: var(--bg-card); border-color: var(--accent-border); color: var(--accent);'
            : 'background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-muted);'"
          aria-hidden="true"
        >
          <ChevronDown class="w-2.5 h-2.5" />
        </span>
      </button>

      <Transition name="ur-capsule">
        <div
          v-if="open"
          class="ur-source-capsule absolute left-0 top-full mt-2.5 flex items-center gap-1 py-1.5 pl-1.5 pr-3 rounded-full border whitespace-nowrap z-50 select-none"
          role="listbox"
          aria-label="选择音乐平台"
          @click.stop
        >
          <button
            v-for="item in options"
            :key="item.id"
            type="button"
            role="option"
            :aria-selected="item.id === modelValue"
            :aria-label="item.name"
            class="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer transition-all duration-150 hover:-translate-y-0.5 hover:scale-110 active:scale-95"
            :style="item.id === modelValue
              ? 'background: var(--accent-soft); border-color: var(--accent);'
              : 'background: transparent; border-color: transparent;'"
            @mouseenter="hoveredId = item.id"
            @mouseleave="hoveredId = null"
            @click.stop="selectFromCapsule(item.id)"
          >
            <img
              v-if="item.iconSrc"
              :src="item.iconSrc"
              :alt="item.name"
              class="w-5 h-5 rounded-sm object-contain pointer-events-none"
            >
            <span v-else class="text-[11px] font-semibold" style="color: var(--text-primary);">{{ item.name.slice(0, 2) }}</span>
          </button>

          <span
            class="w-px h-4 mx-1 flex-shrink-0"
            style="background: var(--border-subtle);"
            aria-hidden="true"
          />

          <span
            class="text-xs font-semibold min-w-[4.5rem] text-center px-0.5 transition-colors duration-150"
            style="color: var(--text-primary);"
          >
            {{ previewMeta.name }}
          </span>
        </div>
      </Transition>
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
import { Check, ChevronDown } from 'lucide-vue-next'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { getSourceMeta, type SourceId } from '../sources'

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
const hoveredId = ref<SourceId | null>(null)
const rootRef = ref<HTMLElement | null>(null)
const triggerSpinning = ref(false)

let spinPopTimerId: ReturnType<typeof setTimeout> | null = null

const options = computed(() => props.sources.map((id: SourceId) => getSourceMeta(id)))
const currentMeta = computed(() => getSourceMeta(props.modelValue))
const previewMeta = computed(() => getSourceMeta(hoveredId.value ?? props.modelValue))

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

function toggleCapsule() {
  open.value = !open.value
  if (!open.value) hoveredId.value = null
}

function selectFromCapsule(id: SourceId) {
  open.value = false
  hoveredId.value = null
  if (id !== props.modelValue) {
    emit('update:modelValue', id)
    fireTriggerSpin()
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
  if (!rootRef.value?.contains(e.target as Node)) {
    open.value = false
    hoveredId.value = null
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    hoveredId.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleOutside, true)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  if (spinPopTimerId !== null) clearTimeout(spinPopTimerId)
  document.removeEventListener('click', handleOutside, true)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style>
.ur-source-capsule {
  background: color-mix(in srgb, var(--bg-card) 88%, transparent);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border-color: var(--border-subtle);
  box-shadow: var(--shadow-float);
  transform-origin: 20px top;
}

.ur-capsule-enter-active,
.ur-capsule-leave-active {
  transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1), transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.ur-capsule-enter-from,
.ur-capsule-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.92);
}
</style>
