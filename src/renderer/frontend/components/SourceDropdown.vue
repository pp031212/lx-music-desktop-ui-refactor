<template>
  <div ref="rootRef" class="relative inline-block">
    <button
      type="button"
      :title="currentMeta.name"
      :class="[
        size === 'lg' ? 'h-10 text-xs sm:text-sm' : 'h-8 text-xs',
        iconOnly ? 'w-[56px] justify-center gap-1.5 px-2' : 'px-3 gap-1.5',
      ]"
      class="rounded-full font-medium flex items-center border cursor-pointer transition-all hover:opacity-90 whitespace-nowrap flex-shrink-0"
      style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary); box-shadow: var(--shadow-card);"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click.stop="open = !open"
    >
      <img
        v-if="currentMeta.iconSrc"
        :src="currentMeta.iconSrc"
        :alt="currentMeta.name"
        :class="iconOnly ? 'w-[17px] h-[17px]' : 'w-3.5 h-3.5'"
        class="rounded-sm object-contain flex-shrink-0"
      >
      <span v-if="!iconOnly || !currentMeta.iconSrc">{{ currentMeta.name }}</span>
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
  </div>
</template>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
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
const rootRef = ref<HTMLElement | null>(null)

const options = computed(() => props.sources.map((id: SourceId) => getSourceMeta(id)))
const currentMeta = computed(() => getSourceMeta(props.modelValue))

function select(id: SourceId) {
  open.value = false
  emit('update:modelValue', id)
}

function handleOutside(e: MouseEvent) {
  if (!rootRef.value?.contains(e.target as Node)) open.value = false
}

onMounted(() => {
  document.addEventListener('click', handleOutside, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', handleOutside, true)
})
</script>
