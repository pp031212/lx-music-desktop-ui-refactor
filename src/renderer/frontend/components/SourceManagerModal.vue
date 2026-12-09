<template>
  <Transition name="ur-modal">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="emit('update:open', false)"
    >
      <div
        class="ur-modal-card relative w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
      style="background: var(--bg-card); border-color: var(--border-subtle);"
      @dragenter.prevent="onDragEnter"
      @dragover.prevent="onDragOver"
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onFileDrop"
    >
      <!-- Drag-and-drop overlay -->
      <div
        v-if="isDraggingFile"
        class="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 p-6 backdrop-blur-sm transition-all"
        style="background: color-mix(in srgb, var(--bg-card) 88%, transparent);"
      >
        <div
          class="w-full h-full rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2"
          style="border-color: var(--accent); background: var(--accent-soft);"
        >
          <Upload class="w-7 h-7" style="color: var(--accent);" />
          <div class="text-sm font-semibold" style="color: var(--accent);">松开鼠标即可导入 .js 音源脚本</div>
          <div class="text-xs" style="color: var(--text-secondary);">支持一次拖入单个或多个本地脚本文件</div>
        </div>
      </div>
      <!-- Compact Header -->
      <div class="px-5 py-3.5 border-b flex items-center justify-between flex-shrink-0" style="border-color: var(--border-subtle);">
        <div class="flex items-baseline gap-2">
          <h3 class="font-semibold text-base">自定义音源</h3>
          <span class="text-xs tabular-nums" style="color: var(--text-muted);">{{ sources.length }} 个</span>
        </div>
        <button
          type="button"
          class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          style="color: var(--text-secondary);"
          @click="emit('update:open', false)"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <!-- Main Focus: Spacious Source List (click row directly to select & highlight) -->
      <div class="p-3.5 overflow-y-auto flex-1 space-y-2 min-h-[260px]">
        <template v-if="sources.length">
          <div
            v-for="src in sources"
            :key="src.id"
            role="button"
            tabindex="0"
            class="group px-3.5 py-3 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all"
            :style="activeApiSource === src.id
              ? { background: 'var(--accent-soft)', borderColor: 'var(--accent)' }
              : { background: 'var(--bg-elevated)', borderColor: 'transparent' }"
            @click="emit('select-source', src.id)"
            @keydown.enter.prevent="emit('select-source', src.id)"
          >
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2 min-w-0">
                <span
                  class="text-sm font-semibold truncate"
                  :style="activeApiSource === src.id ? { color: 'var(--accent)' } : { color: 'var(--text-primary)' }"
                >
                  {{ src.name }}
                </span>
                <span
                  v-if="src.version"
                  class="text-[11px] font-medium px-1.5 py-0.5 rounded-md tabular-nums flex-shrink-0"
                  style="background: var(--bg-card); color: var(--text-secondary);"
                >
                  {{ /^v/i.test(String(src.version)) ? src.version : `v${src.version}` }}
                </span>
              </div>
              <div class="text-xs mt-1 truncate" style="color: var(--text-secondary);">
                <span v-if="src.author">{{ src.author }}<template v-if="src.description"> · </template></span>
                <span>{{ src.description || (!src.author ? '自定义音源' : '') }}</span>
              </div>
            </div>

            <div class="flex items-center gap-1.5 flex-shrink-0">
              <Check
                v-if="activeApiSource === src.id"
                class="w-4 h-4 flex-shrink-0"
                style="color: var(--accent);"
              />
              <button
                type="button"
                class="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-rose-500/15 text-rose-500 transition-all cursor-pointer"
                title="删除音源"
                @click.stop="emit('remove-source', src.id)"
              >
                <Trash2 class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </template>
        <div v-else class="py-16 text-center text-xs" style="color: var(--text-muted);">
          尚未导入自定义音源，可将 .js 脚本直接拖入此处，或点击下方按钮导入
        </div>
      </div>

      <!-- Compact Footer for Import Actions -->
      <div
        class="px-4 py-3 border-t flex-shrink-0 space-y-2.5"
        style="border-color: var(--border-subtle); background: var(--bg-sidebar);"
      >
        <div v-if="showOnlineInput" class="flex items-center gap-2">
          <input
            v-model="onlineUrl"
            type="url"
            placeholder="粘贴 .js 音源直链（https://...）"
            class="flex-1 h-8 px-3 rounded-xl border text-xs outline-none"
            style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
            @keyup.enter="submitOnlineImport"
          >
          <button
            type="button"
            :disabled="importingUrl || !onlineUrl.trim()"
            class="h-8 px-3.5 rounded-xl text-xs font-semibold text-white flex-shrink-0 cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-45"
            style="background: var(--accent);"
            @click="submitOnlineImport"
          >
            {{ importingUrl ? '导入中…' : '导入' }}
          </button>
          <button
            type="button"
            class="h-8 px-2.5 rounded-xl text-xs cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
            style="color: var(--text-muted);"
            @click="showOnlineInput = false"
          >
            取消
          </button>
        </div>

        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px]" style="color: var(--text-muted);">点击切换 · 支持拖入 .js 文件</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="h-8 px-3 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
              @click="showOnlineInput = !showOnlineInput"
            >
              <Link2 class="w-3.5 h-3.5" />
              <span>在线导入</span>
            </button>
            <button
              type="button"
              class="h-8 px-3 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
              @click="emit('import-files')"
            >
              <FolderPlus class="w-3.5 h-3.5" />
              <span>本地导入</span>
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { Check, FolderPlus, Link2, Trash2, Upload, X } from 'lucide-vue-next'
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  open: boolean
  sources: LX.UserApi.UserApiInfo[]
  activeApiSource: string
  importingUrl?: boolean
}>(), {
  importingUrl: false,
})

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'select-source', id: string): void
  (e: 'remove-source', id: string): void
  (e: 'import-files'): void
  (e: 'import-scripts', files: Array<{ name: string, content: string }>): void
  (e: 'import-url', url: string): void
  (e: 'notify', msg: string): void
}>()

const showOnlineInput = ref(false)
const onlineUrl = ref('')
const isDraggingFile = ref(false)
let dragDepth = 0

function hasDraggedFiles(e: DragEvent): boolean {
  const types = e.dataTransfer?.types
  return Boolean(types && Array.from(types).includes('Files'))
}

function onDragEnter(e: Event) {
  if (!(e instanceof DragEvent) || !hasDraggedFiles(e)) return
  dragDepth += 1
  isDraggingFile.value = true
}

function onDragOver(e: Event) {
  if (!(e instanceof DragEvent) || !hasDraggedFiles(e)) return
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'
  isDraggingFile.value = true
}

function onDragLeave(e: Event) {
  if (!(e instanceof DragEvent) || !hasDraggedFiles(e)) return
  dragDepth = Math.max(0, dragDepth - 1)
  if (dragDepth === 0) isDraggingFile.value = false
}

async function onFileDrop(e: Event) {
  if (!(e instanceof DragEvent)) return
  dragDepth = 0
  isDraggingFile.value = false
  const rawFiles = Array.from(e.dataTransfer?.files ?? [])
  if (!rawFiles.length) return
  const jsFiles = rawFiles.filter(f => f.name.toLowerCase().endsWith('.js'))
  if (!jsFiles.length) {
    emit('notify', '请拖入 .js 格式的自定义音源脚本')
    return
  }
  try {
    const scripts: Array<{ name: string, content: string }> = []
    for (const file of jsFiles) {
      const content = await file.text()
      if (content.trim()) scripts.push({ name: file.name, content })
    }
    if (!scripts.length) {
      emit('notify', '拖入的脚本文件为空')
      return
    }
    emit('import-scripts', scripts)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '读取拖入文件失败')
  }
}

function submitOnlineImport() {
  const url = onlineUrl.value.trim()
  if (!url || props.importingUrl) return
  emit('import-url', url)
}

watch(() => props.open, (isOpen) => {
  if (!isOpen) {
    onlineUrl.value = ''
    showOnlineInput.value = false
    dragDepth = 0
    isDraggingFile.value = false
  }
})

watch(() => props.importingUrl, (loading, wasLoading) => {
  if (wasLoading && !loading) {
    onlineUrl.value = ''
    showOnlineInput.value = false
  }
})
</script>
