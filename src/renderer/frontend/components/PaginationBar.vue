<template>
  <div v-if="maxPage > 1" class="flex flex-wrap items-center justify-center gap-3 pt-4 select-none">
    <nav
      class="inline-flex items-center gap-1 p-1 rounded-full border"
      style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
      aria-label="Pagination"
    >
      <button
        type="button"
        class="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        :class="page <= 1 ? 'opacity-35 cursor-not-allowed' : 'cursor-pointer hover:bg-black/5 dark:hover:bg-white/10'"
        style="color: var(--text-secondary);"
        :disabled="page <= 1"
        title="上一页"
        aria-label="上一页"
        @click="goTo(page - 1)"
      >
        <ChevronLeft class="w-4 h-4" />
      </button>

      <button
        v-if="showFirst"
        type="button"
        class="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        style="color: var(--text-secondary);"
        title="第一页"
        aria-label="第一页"
        @click="goTo(1)"
      >
        <ChevronsLeft class="w-4 h-4" />
      </button>

      <button
        v-for="p in pages"
        :key="p"
        type="button"
        class="min-w-[32px] h-8 px-2 rounded-full text-xs tabular-nums flex items-center justify-center transition-all"
        :class="p === page ? 'font-semibold cursor-default shadow-sm' : 'font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10'"
        :style="p === page
          ? 'background: var(--accent); color: #ffffff;'
          : 'color: var(--text-secondary);'"
        :aria-current="p === page ? 'page' : undefined"
        @click="goTo(p)"
      >
        {{ p }}
      </button>

      <button
        v-if="showLast"
        type="button"
        class="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
        style="color: var(--text-secondary);"
        :title="`第 ${maxPage} 页`"
        :aria-label="`第 ${maxPage} 页`"
        @click="goTo(maxPage)"
      >
        <ChevronsRight class="w-4 h-4" />
      </button>

      <button
        type="button"
        class="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        :class="page >= maxPage ? 'opacity-35 cursor-not-allowed' : 'cursor-pointer hover:bg-black/5 dark:hover:bg-white/10'"
        style="color: var(--text-secondary);"
        :disabled="page >= maxPage"
        title="下一页"
        aria-label="下一页"
        @click="goTo(page + 1)"
      >
        <ChevronRight class="w-4 h-4" />
      </button>
    </nav>

    <span class="text-xs tabular-nums" style="color: var(--text-muted);">
      第 {{ page }} / {{ maxPage }} 页
    </span>
  </div>
</template>

<script setup lang="ts">
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-vue-next'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  page: number
  total: number
  limit: number
  windowSize?: number
}>(), {
  windowSize: 5,
})

const emit = defineEmits<{
  change: [page: number]
}>()

const maxPage = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.limit))))

const pages = computed(() => {
  const size = Math.max(1, props.windowSize)
  if (maxPage.value <= size) {
    return Array.from({ length: maxPage.value }, (_, i) => i + 1)
  }
  const half = Math.floor(size / 2)
  let start = props.page - half
  if (start < 1) start = 1
  if (start + size - 1 > maxPage.value) start = maxPage.value - size + 1
  return Array.from({ length: size }, (_, i) => start + i)
})

const showFirst = computed(() => pages.value.length > 0 && pages.value[0] > 1)
const showLast = computed(() => pages.value.length > 0 && pages.value[pages.value.length - 1] < maxPage.value)

function goTo(target: number) {
  const clamped = Math.min(maxPage.value, Math.max(1, target))
  if (clamped !== props.page) emit('change', clamped)
}
</script>
