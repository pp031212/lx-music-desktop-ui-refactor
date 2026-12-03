<template>
  <div
    v-if="open"
    class="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
    @click.self="emit('update:open', false)"
  >
    <div class="w-full max-w-2xl rounded-2xl border border-white/15 bg-slate-900/95 text-white shadow-2xl overflow-hidden backdrop-blur-xl flex flex-col max-h-[85vh]">
      <!-- Header -->
      <div class="px-5 py-4 border-b border-white/10 flex items-center justify-between flex-shrink-0">
        <div class="flex items-center gap-2">
          <AudioWaveform class="w-4 h-4" style="color: var(--accent-bright);" />
          <h3 class="font-semibold text-sm">音效设置</h3>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="text-xs px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white/80 transition-colors cursor-pointer"
            @click="resetAll"
          >
            全部重置
          </button>
          <button
            type="button"
            class="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/70 cursor-pointer"
            @click="emit('update:open', false)"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Segmented Tabs -->
      <div class="px-5 pt-3.5 pb-2 border-b border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-shrink-0">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5"
          :class="activeTab === tab.id ? 'text-slate-950 font-semibold' : 'bg-white/10 text-white/75 hover:bg-white/15 hover:text-white'"
          :style="activeTab === tab.id ? { background: 'var(--accent-bright)' } : undefined"
          @click="activeTab = tab.id"
        >
          <span>{{ tab.label }}</span>
          <span
            v-if="tab.active()"
            class="w-1.5 h-1.5 rounded-full"
            :class="activeTab === tab.id ? 'bg-slate-950' : ''"
            :style="activeTab === tab.id ? undefined : { background: 'var(--accent-bright)' }"
          />
        </button>
      </div>

      <!-- Tab Body -->
      <div class="p-5 overflow-y-auto space-y-5 text-xs flex-1">
        <!-- 1. 10-Band EQ -->
        <template v-if="activeTab === 'eq'">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-medium text-white/85">内置均衡器预设</span>
              <span class="font-medium" style="color: var(--accent-bright);">{{ activeEqLabel }}</span>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="p in EQ_PRESETS"
                :key="p.id"
                type="button"
                class="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                :class="activeEqPresetId === p.id ? 'text-slate-950 font-semibold' : 'bg-white/10 text-white/80 hover:bg-white/20'"
                :style="activeEqPresetId === p.id ? { background: 'var(--accent-bright)' } : undefined"
                @click="applyEqPreset(p)"
              >
                {{ p.name }}
              </button>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-white/5 border border-white/10">
            <div class="grid grid-cols-5 sm:grid-cols-10 gap-2 text-center">
              <div v-for="(freq, idx) in FREQ_LIST" :key="freq" class="flex flex-col items-center gap-2">
                <span class="text-[10px] tabular-nums" style="color: var(--accent-bright);">
                  {{ eqValues[idx] > 0 ? `+${eqValues[idx]}` : eqValues[idx] }}
                </span>
                <div class="h-28 flex items-center justify-center">
                  <input
                    type="range"
                    min="-15"
                    max="15"
                    step="1"
                    :value="eqValues[idx]"
                    class="w-24 h-4 cursor-pointer -rotate-90"
                    :style="{ '--range-pct': `${((eqValues[idx] + 15) / 30) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                    @input="onEqBandInput(idx, Number(($event.target as HTMLInputElement).value))"
                  >
                </div>
                <span class="text-[10px] text-white/60 tabular-nums">{{ formatFreq(freq) }}</span>
              </div>
            </div>
          </div>

          <!-- Custom EQ Presets -->
          <div class="space-y-2 pt-2 border-t border-white/10">
            <div class="flex items-center justify-between gap-2">
              <span class="font-medium text-white/85">自定义 EQ 预设</span>
              <div class="flex items-center gap-1.5">
                <input
                  v-model="newEqPresetName"
                  type="text"
                  placeholder="输入预设名称…"
                  class="h-7 px-2.5 rounded-lg bg-white/10 border border-white/15 text-xs text-white placeholder-white/40 outline-none w-36"
                  @keyup.enter="handleSaveUserEqPreset"
                >
                <button
                  type="button"
                  class="h-7 px-3 rounded-lg hover:opacity-90 text-slate-950 font-semibold cursor-pointer"
                  style="background: var(--accent-bright);"
                  @click="handleSaveUserEqPreset"
                >
                  保存当前
                </button>
              </div>
            </div>
            <div v-if="userEqPresets.length" class="flex flex-wrap gap-1.5">
              <div
                v-for="up in userEqPresets"
                :key="up.id"
                class="inline-flex items-center rounded-full bg-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  class="pl-3 pr-2 py-1 text-white/85 hover:bg-white/10 cursor-pointer"
                  @click="applyUserEqPreset(up)"
                >
                  {{ up.name }}
                </button>
                <button
                  type="button"
                  title="删除预设"
                  class="pr-2 pl-1 py-1 text-white/45 hover:text-rose-400 cursor-pointer"
                  @click="handleRemoveUserEqPreset(up.id)"
                >
                  <X class="w-3 h-3" />
                </button>
              </div>
            </div>
            <p v-else class="text-[11px] text-white/40">调节上方 10 段均衡器后可保存为自定义预设。</p>
          </div>
        </template>

        <!-- 2. Real Convolution Reverb -->
        <template v-else-if="activeTab === 'reverb'">
          <div class="space-y-2.5">
            <span class="font-medium text-white/85 block">脉冲响应混响场景</span>
            <div class="flex flex-wrap gap-1.5">
              <button
                type="button"
                class="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                :class="!convolutionFile ? 'text-slate-950 font-semibold' : 'bg-white/10 text-white/80 hover:bg-white/20'"
                :style="!convolutionFile ? { background: 'var(--accent-bright)' } : undefined"
                @click="selectConvolution('')"
              >
                关闭
              </button>
              <button
                v-for="c in convolutions"
                :key="c.source"
                type="button"
                class="px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                :class="convolutionFile === c.source ? 'text-slate-950 font-semibold' : 'bg-white/10 text-white/80 hover:bg-white/20'"
                :style="convolutionFile === c.source ? { background: 'var(--accent-bright)' } : undefined"
                @click="selectConvolution(c.source)"
              >
                {{ CONVOLUTION_NAMES[c.name] || c.name }}
              </button>
            </div>
          </div>

          <div
            class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4 transition-opacity"
            :class="!convolutionFile ? 'opacity-45 pointer-events-none' : ''"
          >
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-white/80">干声主增益 (Main Gain)</span>
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ mainGain * 10 }}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                :value="mainGain"
                class="w-full h-4 cursor-pointer"
                :style="{ '--range-pct': `${(mainGain / 50) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onMainGainInput(Number(($event.target as HTMLInputElement).value))"
              >
            </div>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-white/80">混响湿声增益 (Send Gain)</span>
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ sendGain * 10 }}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                :value="sendGain"
                class="w-full h-4 cursor-pointer"
                :style="{ '--range-pct': `${(sendGain / 50) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onSendGainInput(Number(($event.target as HTMLInputElement).value))"
              >
            </div>
          </div>
        </template>

        <!-- 3. 3D Panner -->
        <template v-else-if="activeTab === 'panner'">
          <div class="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <div>
              <div class="text-sm font-medium text-white">3D 环绕声场</div>
              <div class="text-[11px] text-white/55 mt-0.5">模拟声源在听者周围旋转移动的空间环绕效果（佩戴耳机体验更佳）</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="pannerEnabled"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :class="pannerEnabled ? '' : 'bg-white/20'"
              :style="pannerEnabled ? { background: 'var(--accent-bright)' } : undefined"
              @click="togglePanner"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="pannerEnabled ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>

          <div
            class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4 transition-opacity"
            :class="!pannerEnabled ? 'opacity-45 pointer-events-none' : ''"
          >
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-white/80">环绕旋转速度</span>
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ pannerSpeed }}</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                :value="pannerSpeed"
                class="w-full h-4 cursor-pointer"
                :style="{ '--range-pct': `${((pannerSpeed - 1) / 49) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onPannerSpeedInput(Number(($event.target as HTMLInputElement).value))"
              >
            </div>
            <div class="space-y-1.5">
              <div class="flex items-center justify-between">
                <span class="text-white/80">声场环绕半径</span>
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ pannerSoundR }}</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                :value="pannerSoundR"
                class="w-full h-4 cursor-pointer"
                :style="{ '--range-pct': `${((pannerSoundR - 1) / 29) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onPannerSoundRInput(Number(($event.target as HTMLInputElement).value))"
              >
            </div>
          </div>
        </template>

        <!-- 4. Pitch Shifter & Playback Rate -->
        <template v-else>
          <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <div class="font-medium text-white/90">播放倍速</div>
                <div class="text-[11px] text-white/50 mt-0.5">调节歌曲播放快慢（0.5x ～ 2.0x）</div>
              </div>
              <div class="flex items-center gap-2">
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ rate.toFixed(2) }}x</span>
                <button
                  v-if="Math.abs(rate - 1) > 0.01"
                  type="button"
                  class="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] cursor-pointer"
                  @click="onRateInput(1)"
                >
                  恢复 1x
                </button>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-[11px] text-white/45">0.5x</span>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.05"
                :value="rate"
                class="flex-1 h-4 cursor-pointer"
                :style="{ '--range-pct': `${((rate - 0.5) / 1.5) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onRateInput(Number(($event.target as HTMLInputElement).value))"
              >
              <span class="text-[11px] text-white/45">2.0x</span>
            </div>

            <div class="pt-3 border-t border-white/10 flex items-center justify-between">
              <div>
                <div class="text-white/90 font-medium">变速不变调</div>
                <div class="text-[11px] text-white/50 mt-0.5">开启后调整倍速时尽量保持人声原音高</div>
              </div>
              <button
                type="button"
                role="switch"
                :aria-checked="preservesPitch"
                class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
                :class="preservesPitch ? '' : 'bg-white/20'"
                :style="preservesPitch ? { background: 'var(--accent-bright)' } : undefined"
                @click="togglePreservesPitch"
              >
                <span
                  class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                  :class="preservesPitch ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>

          <div class="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <div class="font-medium text-white/90">音频变调器 (Pitch Shifter)</div>
                <div class="text-[11px] text-white/50 mt-0.5">独立调整音调高低（1.00 为原调）</div>
              </div>
              <div class="flex items-center gap-2">
                <span class="tabular-nums font-semibold" style="color: var(--accent-bright);">{{ pitchRate.toFixed(2) }}</span>
                <button
                  v-if="Math.abs(pitchRate - 1) > 0.01"
                  type="button"
                  class="px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] cursor-pointer"
                  @click="onPitchInput(1)"
                >
                  原调
                </button>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-[11px] text-white/45">0.60</span>
              <input
                type="range"
                min="0.6"
                max="1.6"
                step="0.02"
                :value="pitchRate"
                class="flex-1 h-4 cursor-pointer"
                :style="{ '--range-pct': `${((pitchRate - 0.6) / 1.0) * 100}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
                @input="onPitchInput(Number(($event.target as HTMLInputElement).value))"
              >
              <span class="text-[11px] text-white/45">1.60</span>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AudioWaveform, X } from 'lucide-vue-next'
import { computed, onMounted, ref, watch } from 'vue'
import { appSetting, saveMediaDeviceId, updateSetting } from '@renderer/store/setting'
import { convolutions, freqs, setMediaDeviceId } from '@renderer/plugins/player'
import { getUserEQPresetList, removeUserEQPreset, saveUserEQPreset } from '@renderer/store/soundEffect'

const props = defineProps<{
  open: boolean
  playbackRate: number
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'notify', msg: string): void
  (e: 'active-change', active: boolean): void
}>()

type EffectTab = 'eq' | 'reverb' | 'panner' | 'pitch'
const activeTab = ref<EffectTab>('eq')

const FREQ_LIST = [...freqs]

const EQ_PRESETS: Array<{ id: string, name: string, bands: number[] }> = [
  { id: 'off', name: '关闭', bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { id: 'pop', name: '流行', bands: [1, 3, 4, 2, 0, -1, 1, 3, 4, 2] },
  { id: 'rock', name: '摇滚', bands: [5, 4, 2, 0, -1, 0, 2, 4, 5, 4] },
  { id: 'vocal', name: '人声', bands: [-2, -1, 1, 3, 5, 5, 3, 1, 0, -1] },
  { id: 'bass', name: '低音增强', bands: [7, 6, 5, 2, 0, 0, 0, 1, 1, 2] },
  { id: 'classic', name: '古典', bands: [4, 3, 2, 1, 0, 0, 1, 2, 3, 4] },
  { id: 'dance', name: '舞曲', bands: [6, 5, 3, 0, -1, 1, 3, 4, 5, 3] },
  { id: 'jazz', name: '爵士', bands: [3, 2, 1, 2, -1, -1, 0, 2, 3, 4] },
]

const CONVOLUTION_NAMES: Record<string, string> = {
  telephone: '电话',
  s2_r4_bd: '教堂',
  bright_hall: '明亮音乐厅',
  cinema_diningroom: '影院大厅',
  dining_living_true_stereo: '客厅立体声',
  living_bedroom_leveled: '卧室',
  spreader50_65ms: '立体声扩展',
  s3_r1_bd: '宽阔礼堂',
  matrix_1: '矩阵混响 1',
  matrix_2: '矩阵混响 2',
  cardiod_35_10_spread: '心形扩散',
  tim_omni_35_10_magnetic: '磁性全向',
  feedback_spring: '弹簧回声',
}

const eqValues = computed<number[]>(() => [
  appSetting['player.soundEffect.biquadFilter.hz31'],
  appSetting['player.soundEffect.biquadFilter.hz62'],
  appSetting['player.soundEffect.biquadFilter.hz125'],
  appSetting['player.soundEffect.biquadFilter.hz250'],
  appSetting['player.soundEffect.biquadFilter.hz500'],
  appSetting['player.soundEffect.biquadFilter.hz1000'],
  appSetting['player.soundEffect.biquadFilter.hz2000'],
  appSetting['player.soundEffect.biquadFilter.hz4000'],
  appSetting['player.soundEffect.biquadFilter.hz8000'],
  appSetting['player.soundEffect.biquadFilter.hz16000'],
])

const activeEqPresetId = computed(() => {
  const cur = eqValues.value
  for (const p of EQ_PRESETS) {
    if (p.bands.every((v, i) => v === cur[i])) return p.id
  }
  return 'custom'
})

const activeEqLabel = computed(() => {
  return EQ_PRESETS.find(p => p.id === activeEqPresetId.value)?.name ?? '自定义'
})

const convolutionFile = computed(() => appSetting['player.soundEffect.convolution.fileName'])
const mainGain = computed(() => appSetting['player.soundEffect.convolution.mainGain'])
const sendGain = computed(() => appSetting['player.soundEffect.convolution.sendGain'])
const pannerEnabled = computed(() => appSetting['player.soundEffect.panner.enable'])
const pannerSpeed = computed(() => appSetting['player.soundEffect.panner.speed'])
const pannerSoundR = computed(() => appSetting['player.soundEffect.panner.soundR'])
const preservesPitch = computed(() => appSetting['player.preservesPitch'])
const pitchRate = computed(() => appSetting['player.soundEffect.pitchShifter.playbackRate'])

const rate = ref(props.playbackRate || 1)
const userEqPresets = ref<LX.SoundEffect.EQPreset[]>([])
const newEqPresetName = ref('')

const tabs: Array<{ id: EffectTab, label: string, active: () => boolean }> = [
  { id: 'eq', label: '10 段均衡器', active: () => eqValues.value.some(v => v !== 0) },
  { id: 'reverb', label: '卷积混响', active: () => Boolean(convolutionFile.value) },
  { id: 'panner', label: '3D 环绕', active: () => Boolean(pannerEnabled.value) },
  { id: 'pitch', label: '倍速与变调', active: () => Math.abs(rate.value - 1) > 0.01 || Math.abs(pitchRate.value - 1) > 0.01 },
]

watch(() => props.playbackRate, (v) => {
  rate.value = v || 1
})

function syncActiveState() {
  const active =
    eqValues.value.some(v => v !== 0) ||
    Boolean(convolutionFile.value) ||
    Boolean(pannerEnabled.value) ||
    Math.abs(rate.value - 1) > 0.01 ||
    Math.abs(pitchRate.value - 1) > 0.01
  emit('active-change', active)
}

watch(
  () => [eqValues.value, convolutionFile.value, pannerEnabled.value, rate.value, pitchRate.value],
  syncActiveState,
  { deep: true, immediate: true },
)

function formatFreq(f: number): string {
  return f >= 1000 ? `${f / 1000}k` : `${f}`
}

async function ensureDefaultAudioDevice() {
  if (appSetting['player.mediaDeviceId'] !== 'default') {
    await setMediaDeviceId('default').catch(() => {})
    saveMediaDeviceId('default')
  }
}

async function applyEqBands(bands: number[]) {
  await ensureDefaultAudioDevice()
  updateSetting({
    'player.soundEffect.biquadFilter.hz31': bands[0] ?? 0,
    'player.soundEffect.biquadFilter.hz62': bands[1] ?? 0,
    'player.soundEffect.biquadFilter.hz125': bands[2] ?? 0,
    'player.soundEffect.biquadFilter.hz250': bands[3] ?? 0,
    'player.soundEffect.biquadFilter.hz500': bands[4] ?? 0,
    'player.soundEffect.biquadFilter.hz1000': bands[5] ?? 0,
    'player.soundEffect.biquadFilter.hz2000': bands[6] ?? 0,
    'player.soundEffect.biquadFilter.hz4000': bands[7] ?? 0,
    'player.soundEffect.biquadFilter.hz8000': bands[8] ?? 0,
    'player.soundEffect.biquadFilter.hz16000': bands[9] ?? 0,
  })
}

function applyEqPreset(p: { name: string, bands: number[] }) {
  void applyEqBands(p.bands)
  emit('notify', `均衡器预设：${p.name}`)
}

function onEqBandInput(idx: number, val: number) {
  const v = Math.round(val)
  void ensureDefaultAudioDevice()
  const patches: Array<Partial<LX.AppSetting>> = [
    { 'player.soundEffect.biquadFilter.hz31': v },
    { 'player.soundEffect.biquadFilter.hz62': v },
    { 'player.soundEffect.biquadFilter.hz125': v },
    { 'player.soundEffect.biquadFilter.hz250': v },
    { 'player.soundEffect.biquadFilter.hz500': v },
    { 'player.soundEffect.biquadFilter.hz1000': v },
    { 'player.soundEffect.biquadFilter.hz2000': v },
    { 'player.soundEffect.biquadFilter.hz4000': v },
    { 'player.soundEffect.biquadFilter.hz8000': v },
    { 'player.soundEffect.biquadFilter.hz16000': v },
  ]
  const patch = patches[idx]
  if (patch) updateSetting(patch)
}

async function handleSaveUserEqPreset() {
  const name = newEqPresetName.value.trim()
  if (!name) {
    emit('notify', '请先输入预设名称')
    return
  }
  const cur = eqValues.value
  const preset: LX.SoundEffect.EQPreset = {
    id: `eq_${Date.now()}`,
    name,
    hz31: cur[0],
    hz62: cur[1],
    hz125: cur[2],
    hz250: cur[3],
    hz500: cur[4],
    hz1000: cur[5],
    hz2000: cur[6],
    hz4000: cur[7],
    hz8000: cur[8],
    hz16000: cur[9],
  }
  await saveUserEQPreset(preset)
  userEqPresets.value = [...(await getUserEQPresetList())]
  newEqPresetName.value = ''
  emit('notify', `已保存预设「${name}」`)
}

function applyUserEqPreset(up: LX.SoundEffect.EQPreset) {
  void applyEqBands([up.hz31, up.hz62, up.hz125, up.hz250, up.hz500, up.hz1000, up.hz2000, up.hz4000, up.hz8000, up.hz16000])
  emit('notify', `已应用预设「${up.name}」`)
}

async function handleRemoveUserEqPreset(id: string) {
  await removeUserEQPreset(id)
  userEqPresets.value = [...(await getUserEQPresetList())]
}

async function selectConvolution(source: string) {
  await ensureDefaultAudioDevice()
  const target = convolutions.find(c => c.source === source)
  const patch: Partial<LX.AppSetting> = {
    'player.soundEffect.convolution.fileName': source,
  }
  if (target) {
    patch['player.soundEffect.convolution.mainGain'] = Math.round(target.mainGain * 10)
    patch['player.soundEffect.convolution.sendGain'] = Math.round(target.sendGain * 10)
  }
  updateSetting(patch)
  const label = target ? (CONVOLUTION_NAMES[target.name] || target.name) : '关闭'
  emit('notify', `卷积混响：${label}`)
}

function onMainGainInput(val: number) {
  updateSetting({ 'player.soundEffect.convolution.mainGain': Math.round(val) })
}

function onSendGainInput(val: number) {
  updateSetting({ 'player.soundEffect.convolution.sendGain': Math.round(val) })
}

async function togglePanner() {
  await ensureDefaultAudioDevice()
  const next = !pannerEnabled.value
  updateSetting({ 'player.soundEffect.panner.enable': next })
  emit('notify', next ? '已开启 3D 环绕' : '已关闭 3D 环绕')
}

function onPannerSpeedInput(val: number) {
  updateSetting({ 'player.soundEffect.panner.speed': Math.round(val) })
}

function onPannerSoundRInput(val: number) {
  updateSetting({ 'player.soundEffect.panner.soundR': Math.round(val) })
}

function onRateInput(val: number) {
  rate.value = val
  window.app_event.setPlaybackRate(val)
}

function togglePreservesPitch() {
  updateSetting({ 'player.preservesPitch': !preservesPitch.value })
}

async function onPitchInput(val: number) {
  await ensureDefaultAudioDevice()
  updateSetting({ 'player.soundEffect.pitchShifter.playbackRate': Number(val.toFixed(2)) })
}

function resetAll() {
  void applyEqBands([0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
  updateSetting({
    'player.soundEffect.convolution.fileName': '',
    'player.soundEffect.convolution.mainGain': 10,
    'player.soundEffect.convolution.sendGain': 0,
    'player.soundEffect.panner.enable': false,
    'player.soundEffect.panner.soundR': 5,
    'player.soundEffect.panner.speed': 25,
    'player.soundEffect.pitchShifter.playbackRate': 1,
    'player.preservesPitch': true,
  })
  rate.value = 1
  window.app_event.setPlaybackRate(1)
  emit('notify', '已重置所有音效设置')
}

onMounted(() => {
  void getUserEQPresetList().then((list) => {
    userEqPresets.value = [...list]
  }).catch(() => {})
})
</script>
