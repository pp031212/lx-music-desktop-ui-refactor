<template>
  <div
    v-show="!shouldHide"
    class="lrc-shell"
    :class="[
      viewMode === 'compact' ? 'is-compact' : 'is-classic',
      isLocked ? 'is-locked' : 'is-unlocked',
      hovered && !isLocked ? 'is-hovered' : '',
    ]"
    :style="rootStyle"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @mousedown="onDragMouseDown"
  >
    <!-- Hover-only minimalist control pill (hidden when locked) -->
    <div
      v-if="!isLocked"
      class="lrc-toolbar"
      @mousedown.stop
    >
      <span class="lrc-drag-hint" @mousedown.stop="onDragMouseDown">拖动</span>
      <button
        type="button"
        class="lrc-btn"
        :title="viewMode === 'compact' ? '切换为原版多行滚动' : '切换为简洁悬浮条'"
        @click="toggleViewMode"
      >
        {{ viewMode === 'compact' ? '多行' : '简洁' }}
      </button>
      <button
        type="button"
        class="lrc-btn"
        title="减小字号"
        @click="adjustFontSize(-2)"
      >
        A-
      </button>
      <button
        type="button"
        class="lrc-btn"
        title="增大字号"
        @click="adjustFontSize(2)"
      >
        A+
      </button>
      <button
        type="button"
        class="lrc-btn"
        title="锁定桌面歌词（鼠标穿透）"
        @click="lockDesktopLyric"
      >
        锁定
      </button>
      <button
        type="button"
        class="lrc-btn lrc-btn-close"
        title="关闭桌面歌词"
        @click="closeDesktopLyric"
      >
        ×
      </button>
    </div>

    <!-- 1. COMPACT MODE (Default): Left-Right alternating dual-line bar with active translation/romaji -->
    <div v-if="viewMode === 'compact'" class="lrc-compact-stage">
      <!-- Top slot (Left-aligned: even lyric indices 0, 2, 4...) -->
      <div class="lrc-slot lrc-slot-left" :class="compactTopSlot.isActive ? 'is-active' : 'is-upcoming'">
        <div
          class="lrc-main-line"
          :class="isMainBold ? 'is-bold' : ''"
          :style="{
            fontSize: `${fontSize}px`,
            color: compactTopSlot.isActive ? playedColor : unplayColor,
          }"
        >
          {{ compactTopSlot.text || '\u00a0' }}
        </div>
        <div
          v-for="(ext, extIdx) in compactTopSlot.exts"
          :key="`top-ext-${extIdx}`"
          class="lrc-sub-line"
          :class="isSubBold ? 'is-bold' : ''"
          :style="{
            fontSize: `${extFontSize}px`,
            color: playedColor,
          }"
        >
          {{ ext }}
        </div>
      </div>

      <!-- Bottom slot (Right-aligned: odd lyric indices 1, 3, 5...) -->
      <div class="lrc-slot lrc-slot-right" :class="compactBottomSlot.isActive ? 'is-active' : 'is-upcoming'">
        <div
          class="lrc-main-line"
          :class="isMainBold ? 'is-bold' : ''"
          :style="{
            fontSize: `${fontSize}px`,
            color: compactBottomSlot.isActive ? playedColor : unplayColor,
          }"
        >
          {{ compactBottomSlot.text || '\u00a0' }}
        </div>
        <div
          v-for="(ext, extIdx) in compactBottomSlot.exts"
          :key="`bot-ext-${extIdx}`"
          class="lrc-sub-line"
          :class="isSubBold ? 'is-bold' : ''"
          :style="{
            fontSize: `${extFontSize}px`,
            color: playedColor,
          }"
        >
          {{ ext }}
        </div>
      </div>
    </div>

    <!-- 2. CLASSIC MODE (Optional): Original multi-line scrolling box -->
    <div
      v-else
      ref="classicBoxRef"
      class="lrc-classic-stage"
      :style="{ textAlign: alignMode }"
    >
      <template v-if="lyric.lines.length">
        <div
          v-for="(item, idx) in lyric.lines"
          :key="String(idx)"
          :data-classic-idx="idx"
          class="lrc-classic-line"
          :class="[
            Number(idx) === lyric.line ? 'is-active' : '',
            isMainBold ? 'is-bold' : '',
          ]"
          :style="{
            fontSize: `${Number(idx) === lyric.line ? Math.round(fontSize * 1.08) : fontSize}px`,
            color: Number(idx) === lyric.line ? playedColor : unplayColor,
            marginBottom: `${lineGap}px`,
          }"
        >
          <div>{{ stripWordTags(item.text) }}</div>
          <template v-if="item.extendedLyrics && item.extendedLyrics.length">
            <div
              v-for="(ext, extIdx) in item.extendedLyrics"
              :key="String(extIdx)"
              class="lrc-classic-ext"
              :class="isSubBold ? 'is-bold' : ''"
              :style="{ fontSize: `${Math.max(12, Math.round(fontSize * 0.74))}px`, color: Number(idx) === lyric.line ? playedColor : unplayColor }"
            >
              {{ stripWordTags(ext) }}
            </div>
          </template>
        </div>
      </template>
      <div
        v-else
        class="lrc-main-line"
        :style="{ fontSize: `${fontSize}px`, color: unplayColor }"
      >
        {{ fallbackTitle }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { lyric } from './store/lyric'
import { isPlay, musicInfo, setting } from './store/state'
import { setWindowBounds, updateSetting } from './utils/ipc'

type DesktopLyricViewMode = 'compact' | 'classic'

const viewMode = computed<DesktopLyricViewMode>(() => (
  setting['desktopLyric.viewMode'] === 'classic' ? 'classic' : 'compact'
))
const hovered = ref(false)
const classicBoxRef = ref<HTMLElement | null>(null)

const isLocked = computed(() => Boolean(setting['desktopLyric.isLock']))
const shouldHide = computed(() => Boolean(setting['desktopLyric.pauseHide']) && !isPlay.value)
const fontSize = computed(() => Math.max(14, Number(setting['desktopLyric.style.fontSize'] ?? 22)))
const lineGap = computed(() => Math.max(8, Number(setting['desktopLyric.style.lineGap'] ?? 14)))
const opacityRatio = computed(() => Math.min(1, Math.max(0.2, Number(setting['desktopLyric.style.opacity'] ?? 95) / 100)))
const alignMode = computed<'left' | 'center' | 'right'>(() => {
  const a = setting['desktopLyric.style.align']
  if (a === 'left' || a === 'right') return a
  return 'center'
})
const playedColor = computed(() => {
  const v = (setting['desktopLyric.style.lyricPlayedColor'] ?? '').trim()
  return v || '#56b4ff'
})
const unplayColor = computed(() => {
  const v = (setting['desktopLyric.style.lyricUnplayColor'] ?? '').trim()
  return v || '#ffffff'
})
const shadowColor = computed(() => {
  const v = (setting['desktopLyric.style.lyricShadowColor'] ?? '').trim()
  return v || 'rgba(0, 0, 0, 0.55)'
})
const isMainBold = computed(() => Boolean(setting['desktopLyric.style.isFontWeightFont'] || setting['desktopLyric.style.isFontWeightLine']))
const isSubBold = computed(() => Boolean(setting['desktopLyric.style.isFontWeightExtended']))

const rootStyle = computed<Record<string, string>>(() => {
  const customFont = (setting['desktopLyric.style.font'] ?? '').trim().replace(/^["']|["']$/g, '')
  const fontFamily = customFont
    ? `"${customFont}", 'LXPoppins', 'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`
    : 'LXPoppins, Poppins, Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif'
  return {
    fontFamily,
    opacity: String(opacityRatio.value),
    '--lrc-shadow': shadowColor.value,
  }
})

const fallbackTitle = computed(() => {
  if (musicInfo.name) {
    return musicInfo.singer ? `${musicInfo.name} - ${musicInfo.singer}` : musicInfo.name
  }
  return 'LX Music UR'
})

const currentLineObj = computed(() => lyric.lines[lyric.line] ?? null)
const nextLineObj = computed(() => lyric.lines[lyric.line + 1] ?? null)

function stripWordTags(text: string): string {
  return text.replace(/<\d+,\d+(?:,\d+)?>/g, '')
}

interface CompactSlot {
  text: string
  exts: string[]
  isActive: boolean
}

const extFontSize = computed(() => Math.max(12, Math.round(fontSize.value * 0.68)))

const currentMainText = computed(() => {
  if (currentLineObj.value?.text) return stripWordTags(currentLineObj.value.text)
  if (lyric.text) return stripWordTags(lyric.text)
  return fallbackTitle.value
})

function getLineExts(lineObj: { extendedLyrics?: string[] } | null): string[] {
  return (lineObj?.extendedLyrics ?? []).map(stripWordTags).filter(Boolean)
}

const compactTopSlot = computed<CompactSlot>(() => {
  if (!lyric.lines.length || lyric.line < 0) {
    return { text: currentMainText.value, exts: [], isActive: true }
  }
  if (lyric.line % 2 === 0) {
    const cur = currentLineObj.value
    return {
      text: cur?.text ? stripWordTags(cur.text) : currentMainText.value,
      exts: getLineExts(cur),
      isActive: true,
    }
  }
  const next = nextLineObj.value
  return {
    text: next?.text ? stripWordTags(next.text) : '',
    exts: [],
    isActive: false,
  }
})

const compactBottomSlot = computed<CompactSlot>(() => {
  if (!lyric.lines.length || lyric.line < 0) {
    return { text: '', exts: [], isActive: false }
  }
  if (lyric.line % 2 === 0) {
    const next = nextLineObj.value
    return {
      text: next?.text ? stripWordTags(next.text) : '',
      exts: [],
      isActive: false,
    }
  }
  const cur = currentLineObj.value
  return {
    text: cur?.text ? stripWordTags(cur.text) : currentMainText.value,
    exts: getLineExts(cur),
    isActive: true,
  }
})

const activeExtCount = computed(() => Math.max(compactTopSlot.value.exts.length, compactBottomSlot.value.exts.length))

const neededCompactHeight = computed(() => {
  const mainLineH = Math.ceil(fontSize.value * 1.35)
  const extLineH = Math.ceil(extFontSize.value * 1.32) + 3
  return Math.max(128, 56 + mainLineH * 2 + 8 + activeExtCount.value * extLineH)
})

function applyBoundsForMode(mode: DesktopLyricViewMode, force = false) {
  if (mode === 'compact') {
    const curW = window.outerWidth || 680
    const curH = window.outerHeight || 300
    const targetH = neededCompactHeight.value
    if (force || curH < targetH || curH > Math.max(220, targetH + 48)) {
      setWindowBounds({ x: 0, y: 0, w: Math.max(660, curW), h: targetH })
    }
  } else {
    const curW = window.outerWidth || 460
    const curH = window.outerHeight || 128
    if (force || curH < 220) {
      setWindowBounds({ x: 0, y: 0, w: Math.min(540, Math.max(420, curW)), h: 320 })
    }
  }
}

function toggleViewMode() {
  const next: DesktopLyricViewMode = viewMode.value === 'compact' ? 'classic' : 'compact'
  setting['desktopLyric.viewMode'] = next
  void updateSetting({ 'desktopLyric.viewMode': next })
}

watch(viewMode, (mode) => {
  applyBoundsForMode(mode, true)
})

watch(neededCompactHeight, (targetH) => {
  if (viewMode.value !== 'compact') return
  const curH = window.outerHeight || 0
  if (curH < targetH) {
    setWindowBounds({ x: 0, y: 0, w: Math.max(660, window.outerWidth || 680), h: targetH })
  }
})

function adjustFontSize(delta: number) {
  const next = Math.min(48, Math.max(12, fontSize.value + delta))
  void updateSetting({ 'desktopLyric.style.fontSize': next })
}

function lockDesktopLyric() {
  void updateSetting({ 'desktopLyric.isLock': true })
}

function closeDesktopLyric() {
  void updateSetting({ 'desktopLyric.enable': false })
}

function scrollClassicToActive() {
  const box = classicBoxRef.value
  if (!box || viewMode.value !== 'classic') return
  const el = box.querySelector(`[data-classic-idx="${lyric.line}"]`)
  if (!(el instanceof HTMLElement)) return
  const targetTop = Math.max(0, el.offsetTop - box.clientHeight * 0.42 + el.offsetHeight * 0.5)
  box.scrollTo({ top: targetTop, behavior: 'smooth' })
}

watch(() => [lyric.line, viewMode.value], () => {
  if (viewMode.value === 'classic') {
    void nextTick(scrollClassicToActive)
  }
})

watch(isLocked, (locked) => {
  if (locked) {
    hovered.value = false
    onDragMouseUp()
  }
})

let dragging = false
let lastScreenX = 0
let lastScreenY = 0

function onDragMouseMove(e: MouseEvent) {
  if (!dragging) return
  const dx = e.screenX - lastScreenX
  const dy = e.screenY - lastScreenY
  if (dx === 0 && dy === 0) return
  lastScreenX = e.screenX
  lastScreenY = e.screenY
  setWindowBounds({ x: dx, y: dy, w: window.outerWidth, h: window.outerHeight })
}

function onDragMouseUp() {
  dragging = false
  window.removeEventListener('mousemove', onDragMouseMove)
  window.removeEventListener('mouseup', onDragMouseUp)
}

function onDragMouseDown(e: Event) {
  if (!(e instanceof MouseEvent)) return
  if (isLocked.value || e.button !== 0) return
  dragging = true
  lastScreenX = e.screenX
  lastScreenY = e.screenY
  window.addEventListener('mousemove', onDragMouseMove)
  window.addEventListener('mouseup', onDragMouseUp)
}

function onStorageChange(e: StorageEvent) {
  if (e.key === 'lx-ur-desktop-lyric-played-color' && e.newValue) {
    setting['desktopLyric.style.lyricPlayedColor'] = e.newValue
  } else if (e.key === 'lx-ur-desktop-lyric-unplay-color' && e.newValue) {
    setting['desktopLyric.style.lyricUnplayColor'] = e.newValue
  }
}

onMounted(() => {
  window.addEventListener('storage', onStorageChange)
  applyBoundsForMode(viewMode.value, false)
})

onBeforeUnmount(() => {
  window.removeEventListener('storage', onStorageChange)
  onDragMouseUp()
})
</script>

<style>
@font-face {
  font-family: 'LXPoppins';
  src: url('../renderer/frontend/fonts/poppins.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: transparent;
  user-select: none;
}
</style>

<style>
.lrc-shell {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 36px 18px 14px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  border-radius: 16px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
  border: 1px solid transparent;
}

.lrc-shell.is-unlocked {
  cursor: move;
}

.lrc-shell.is-locked {
  pointer-events: none;
  cursor: default;
}

.lrc-shell.is-hovered {
  background: rgba(15, 17, 21, 0.42);
  border-color: rgba(255, 255, 255, 0.14);
}

.lrc-toolbar {
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  width: max-content;
  max-width: calc(100% - 16px);
  white-space: nowrap;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(15, 17, 21, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(12px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease;
  z-index: 10;
  cursor: default;
}

.lrc-shell.is-hovered .lrc-toolbar {
  opacity: 1;
  pointer-events: auto;
}

.lrc-drag-hint {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.55);
  padding: 0 5px;
  cursor: move;
  white-space: nowrap;
  flex-shrink: 0;
}

.lrc-btn {
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.88);
  font-size: 11px;
  font-weight: 500;
  padding: 3px 7px;
  white-space: nowrap;
  flex-shrink: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.lrc-btn:hover {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.lrc-btn-close:hover {
  background: rgba(244, 63, 94, 0.85);
}

.lrc-compact-stage {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.lrc-slot {
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: opacity 0.22s ease;
}

.lrc-slot-left {
  text-align: left;
  padding-right: 10%;
}

.lrc-slot-right {
  text-align: right;
  padding-left: 10%;
}

.lrc-slot.is-upcoming {
  opacity: 0.72;
}

.lrc-slot.is-active {
  opacity: 1;
}

.lrc-main-line {
  line-height: 1.35;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 8px var(--lrc-shadow, rgba(0, 0, 0, 0.55)), 0 0 2px rgba(0, 0, 0, 0.45);
  transition: color 0.22s ease, opacity 0.22s ease;
  word-break: break-word;
}

.lrc-sub-line {
  line-height: 1.32;
  opacity: 0.86;
  text-shadow: 0 1px 6px var(--lrc-shadow, rgba(0, 0, 0, 0.5)), 0 0 2px rgba(0, 0, 0, 0.4);
  word-break: break-word;
}

.is-bold {
  font-weight: 700;
}

.lrc-classic-stage {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 40px 6px;
  box-sizing: border-box;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 82%, transparent 100%);
}

.lrc-classic-stage::-webkit-scrollbar {
  display: none;
}

.lrc-classic-line {
  line-height: 1.45;
  opacity: 0.68;
  text-shadow: 0 2px 6px var(--lrc-shadow, rgba(0, 0, 0, 0.5));
  transition: opacity 0.25s ease, color 0.25s ease;
  word-break: break-word;
}

.lrc-classic-line.is-active {
  opacity: 1;
}

.lrc-classic-ext {
  opacity: 0.82;
  margin-top: 3px;
}
</style>
