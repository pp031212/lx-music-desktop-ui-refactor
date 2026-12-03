<template>
  <div class="pointer-events-none absolute inset-0 w-full h-full z-0">
    <canvas ref="domCanvas" class="w-full h-full block" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { getAnalyser } from '@renderer/plugins/player'

const props = defineProps<{
  active: boolean
  playing: boolean
}>()

const getBarWidth = (canvasWidth: number): number => {
  const barWidth = (canvasWidth / 128) * 2.5
  const width = canvasWidth / 86
  const diffWidth = barWidth - width
  return diffWidth > 32
    ? canvasWidth / 128
    : diffWidth > 12 ? width : barWidth
}

const domCanvas = ref<HTMLCanvasElement | null>(null)
let analyser: AnalyserNode | null = null
let ctx: CanvasRenderingContext2D | null = null
let bufferLength = 0
let dataArray: Uint8Array<ArrayBuffer> | null = null
let WIDTH = 0
let HEIGHT = 0
let MAX_HEIGHT = 0
let barWidth = 0
let animationFrameId: number | null = null
let isRunning = false
let frequencyAvg = 0
const maxNum = 255
const themeColor = 'rgba(141, 204, 171, 0.16)'

function syncSize() {
  const canvas = domCanvas.value
  if (!canvas) return
  canvas.width = canvas.clientWidth
  canvas.height = canvas.clientHeight
  WIDTH = canvas.width
  HEIGHT = canvas.height
  MAX_HEIGHT = Math.round((HEIGHT * 0.4) / 255 * 10000) / 10000
  barWidth = getBarWidth(WIDTH)
}

function stopLoop() {
  if (animationFrameId !== null) {
    window.cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }
  isRunning = false
}

function clearCanvas() {
  if (ctx && WIDTH && HEIGHT) {
    ctx.clearRect(0, 0, WIDTH, HEIGHT)
  }
}

function renderFrame() {
  if (!isRunning || !ctx || !analyser || !dataArray) {
    animationFrameId = null
    return
  }

  let x = 0
  analyser.getByteFrequencyData(dataArray)
  ctx.clearRect(0, 0, WIDTH, HEIGHT)
  ctx.fillStyle = themeColor

  for (let i = 0; i < bufferLength; i++) {
    const mult = Math.floor(i / maxNum)
    const num = mult % 2 === 0 ? (i - maxNum * mult) : (maxNum - (i - maxNum * mult))
    const spectrum = num > 90 ? 0 : (dataArray[num + 20] ?? 0)
    frequencyAvg += spectrum * 1.2
  }
  frequencyAvg /= bufferLength
  frequencyAvg *= 1.4
  frequencyAvg = frequencyAvg / maxNum

  for (let i = 0; i < bufferLength; i++) {
    if (x > WIDTH) break
    let barHeight = dataArray[i]
    barHeight = (barHeight * frequencyAvg + barHeight * 0.42) * MAX_HEIGHT
    ctx.fillRect(x, HEIGHT - barHeight, barWidth, barHeight)
    x += barWidth
  }

  animationFrameId = null
  if (isRunning) {
    animationFrameId = window.requestAnimationFrame(renderFrame)
  }
}

function startLoop() {
  stopLoop()
  if (!props.active || !props.playing) {
    if (!props.active) clearCanvas()
    return
  }
  try {
    analyser = getAnalyser()
  } catch {
    analyser = null
  }
  if (!analyser) return
  syncSize()
  bufferLength = analyser.frequencyBinCount
  barWidth = getBarWidth(WIDTH)
  dataArray = new Uint8Array(bufferLength)
  isRunning = true
  renderFrame()
}

watch(() => [props.active, props.playing], () => {
  startLoop()
})

onMounted(() => {
  const canvas = domCanvas.value
  if (canvas) {
    ctx = canvas.getContext('2d')
    syncSize()
  }
  window.addEventListener('resize', syncSize)
  startLoop()
})

onBeforeUnmount(() => {
  stopLoop()
  window.removeEventListener('resize', syncSize)
})
</script>
