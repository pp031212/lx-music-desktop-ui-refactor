<template>
  <div
    ref="boxRef"
    class="overflow-hidden whitespace-nowrap min-w-0 flex items-center"
    :class="center ? 'justify-center' : 'justify-start'"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
  >
    <span
      ref="innerRef"
      class="inline-block leading-snug"
      :class="[!scrolling ? 'max-w-full truncate' : '', textClass]"
      :style="innerStyle"
    >
      {{ text }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  text: string
  center?: boolean
  textClass?: string
}>(), {
  center: false,
  textClass: '',
})

const boxRef = ref<HTMLElement | null>(null)
const innerRef = ref<HTMLElement | null>(null)
const scrolling = ref(false)
const offsetPx = ref(0)
const durationSec = ref(3)

const innerStyle = computed<Record<string, string>>(() => {
  if (!scrolling.value) {
    return {
      transform: 'translateX(0px)',
      transition: 'transform 0.35s ease-out',
    }
  }
  return {
    transform: `translateX(-${offsetPx.value}px)`,
    transition: `transform ${durationSec.value.toFixed(2)}s linear 0.15s`,
  }
})

function onMouseEnter() {
  const box = boxRef.value
  const inner = innerRef.value
  if (!box || !inner) return
  const overflow = inner.scrollWidth - box.clientWidth
  if (overflow <= 2) return
  offsetPx.value = overflow + 12
  durationSec.value = Math.max(2.2, Math.min(12, overflow / 38))
  scrolling.value = true
}

function onMouseLeave() {
  scrolling.value = false
  offsetPx.value = 0
}

watch(() => props.text, () => {
  scrolling.value = false
  offsetPx.value = 0
})
</script>
