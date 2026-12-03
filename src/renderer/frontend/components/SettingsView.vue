<template>
  <div class="max-w-4xl mx-auto flex flex-col md:flex-row gap-6 items-start">
    <!-- Left Settings Navigation (flat directly on canvas, no floating card box) -->
    <aside
      class="w-full md:w-44 flex-shrink-0 flex md:flex-col gap-1 overflow-x-auto no-scrollbar md:sticky md:top-0 pb-3 md:pb-0 md:pr-4 border-b md:border-b-0 md:border-r"
      style="border-color: var(--border-subtle);"
    >
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="px-3 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 whitespace-nowrap cursor-pointer transition-colors"
        :style="activeTab === tab.id
          ? 'background: var(--accent-soft); color: var(--accent); font-weight: 600;'
          : 'background: transparent; color: var(--text-secondary);'"
        @click="activeTab = tab.id"
      >
        <component :is="tab.icon" class="w-4 h-4 flex-shrink-0" />
        <span>{{ tab.label }}</span>
      </button>
    </aside>

    <!-- Right Settings Content -->
    <div class="flex-1 min-w-0 w-full space-y-2">
      <div v-if="loading" class="py-16 text-center text-sm" style="color: var(--text-muted);">
        正在读取配置…
      </div>

      <!-- 1. BASIC & SOURCES -->
      <template v-else-if="activeTab === 'basic'">
        <section
          class="pb-5 border-b flex flex-wrap items-center justify-between gap-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex items-center gap-3.5 min-w-0">
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style="background: var(--accent-soft); color: var(--accent);">
              <PlugZap class="w-5 h-5" />
            </div>
            <div class="min-w-0">
              <div class="text-sm sm:text-base font-bold">自定义音源管理</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">
                已加载 {{ userSources.length }} 个自定义音源脚本，支持导入与快速切换
              </div>
            </div>
          </div>
          <button
            type="button"
            class="h-9 px-4 rounded-full text-xs font-semibold text-white cursor-pointer hover:opacity-90"
            style="background: var(--accent);"
            @click="emit('open-source-modal')"
          >
            管理 / 导入音源
          </button>
        </section>

        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div class="py-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div class="text-sm font-medium">主题配色</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">选择界面主色调，支持浅色与深色模式自适应</div>
            </div>
            <div class="flex items-center gap-2.5">
              <button
                v-for="t in COLOR_THEMES"
                :key="t.id"
                type="button"
                class="h-9 px-3.5 rounded-full border text-xs font-medium flex items-center gap-2 cursor-pointer transition-all"
                :style="colorTheme === t.id
                  ? { background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--accent)' }
                  : { background: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }"
                @click="emit('set-color-theme', t.id)"
              >
                <span
                  class="w-3.5 h-3.5 rounded-full flex-shrink-0 shadow-inner"
                  :style="{ background: t.swatch }"
                />
                <span>{{ t.name }}</span>
              </button>
            </div>
          </div>

          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">深色外观模式</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">切换浅色清爽画布与深色暗调界面</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="darkMode"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: darkMode ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="emit('toggle-dark')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="darkMode ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>

          <div class="py-4 flex flex-wrap items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">界面字体</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">选择电脑已安装的系统字体（如 Poppins、苹方、鸿蒙黑体等）</div>
            </div>
            <select
              :value="String(settings['common.font'] ?? '')"
              class="h-9 px-3 rounded-xl border text-xs outline-none cursor-pointer max-w-[220px]"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @change="handleUiFontChange"
            >
              <option value="">默认（内置 Poppins + 系统字体）</option>
              <option v-for="font in systemFonts" :key="font" :value="font">
                {{ font }}
              </option>
            </select>
          </div>

          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">系统托盘</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">在系统托盘显示图标，关闭主窗口时可最小化到后台</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings['tray.enable'])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings['tray.enable'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool('tray.enable')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings['tray.enable'] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>

          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">自动检查更新</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">启动软件时自动检测新版本</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings['common.tryAutoUpdate'])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings['common.tryAutoUpdate'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool('common.tryAutoUpdate')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings['common.tryAutoUpdate'] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
        </section>
      </template>

      <!-- 2. PLAY & LYRICS -->
      <template v-else-if="activeTab === 'play'">
        <section
          class="py-4 border-b space-y-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-sm font-medium">优先播放音质</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">音源支持时优先获取所选音质，不支持将自动回退</div>
            </div>
            <div class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
              <button
                v-for="q in qualityOptions"
                :key="q.id"
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer transition-all"
                :style="settings['player.playQuality'] === q.id
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card); font-weight: 600;'
                  : 'color: var(--text-secondary);'"
                @click="setField('player.playQuality', q.id)"
              >
                {{ q.label }}
              </button>
            </div>
          </div>

          <div v-if="audioDevices.length" class="pt-3 border-t flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">音频输出设备</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">指定播放声音的输出扬声器或耳机</div>
            </div>
            <select
              :value="String(settings['player.mediaDeviceId'] ?? 'default')"
              class="h-9 px-3 rounded-xl border text-xs outline-none max-w-[240px]"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @change="handleDeviceChange"
            >
              <option value="default">跟随系统默认</option>
              <option v-for="dev in audioDevices" :key="dev.deviceId" :value="dev.deviceId">
                {{ dev.label || dev.deviceId }}
              </option>
            </select>
          </div>
        </section>

        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div
            v-for="item in playBoolItems"
            :key="item.key"
            class="py-4 flex items-center justify-between gap-4"
            style="border-color: var(--border-subtle);"
          >
            <div>
              <div class="text-sm font-medium">{{ item.title }}</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">{{ item.desc }}</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings[item.key])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings[item.key] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool(item.key)"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings[item.key] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
        </section>
      </template>

      <!-- 3. DESKTOP LYRIC -->
      <template v-else-if="activeTab === 'lyric'">
        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div
            v-for="item in lyricBoolItems"
            :key="item.key"
            class="py-4 flex items-center justify-between gap-4"
            style="border-color: var(--border-subtle);"
          >
            <div>
              <div class="text-sm font-medium">{{ item.title }}</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">{{ item.desc }}</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings[item.key])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings[item.key] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool(item.key)"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings[item.key] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">桌面歌词加粗</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">同步控制桌面歌词主歌词与翻译/罗马音的字体加粗</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="desktopLyricFontBold"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: desktopLyricFontBold ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleDesktopLyricBold"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="desktopLyricFontBold ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
        </section>

        <section
          class="py-4 border-b space-y-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex flex-wrap items-center justify-between gap-4 pb-3 border-b" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">桌面歌词形态</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">默认简洁双行悬浮条，也可切回原版多行滚动歌词窗</div>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="h-8 px-3.5 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                :style="desktopLyricMode === 'compact'
                  ? { background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--accent)' }
                  : { background: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }"
                @click="setDesktopLyricMode('compact')"
              >
                简洁悬浮条
              </button>
              <button
                type="button"
                class="h-8 px-3.5 rounded-full border text-xs font-medium cursor-pointer transition-colors"
                :style="desktopLyricMode === 'classic'
                  ? { background: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--accent)' }
                  : { background: 'var(--bg-card)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }"
                @click="setDesktopLyricMode('classic')"
              >
                原版多行
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-4 pb-3 border-b" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">桌面歌词字体</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">单独指定桌面悬浮歌词使用的系统字体</div>
            </div>
            <select
              :value="String(settings['desktopLyric.style.font'] ?? '')"
              class="h-9 px-3 rounded-xl border text-xs outline-none cursor-pointer max-w-[220px]"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @change="handleDesktopLyricFontChange"
            >
              <option value="">默认（内置 Poppins + 系统字体）</option>
              <option v-for="font in systemFonts" :key="font" :value="font">
                {{ font }}
              </option>
            </select>
          </div>

          <div class="flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-medium">歌词字号</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">当前 {{ settings['desktopLyric.style.fontSize'] ?? 20 }} px</div>
            </div>
            <input
              type="range"
              min="12"
              max="48"
              step="1"
              :value="Number(settings['desktopLyric.style.fontSize'] ?? 20)"
              class="w-40 h-4 cursor-pointer"
              :style="{ '--range-pct': `${((Number(settings['desktopLyric.style.fontSize'] ?? 20) - 12) / 36) * 100}%` }"
              @input="handleLyricFontSize"
              @change="handleLyricFontSize"
            >
          </div>

          <div class="pt-3 border-t flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">不透明度</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">当前 {{ settings['desktopLyric.style.opacity'] ?? 95 }}%</div>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              step="5"
              :value="Number(settings['desktopLyric.style.opacity'] ?? 95)"
              class="w-40 h-4 cursor-pointer"
              :style="{ '--range-pct': `${((Number(settings['desktopLyric.style.opacity'] ?? 95) - 20) / 80) * 100}%` }"
              @input="handleLyricOpacity"
              @change="handleLyricOpacity"
            >
          </div>

          <div class="pt-3 border-t flex flex-wrap items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">歌词配色</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">实时调整桌面歌词当前高亮行与副行/未播歌词颜色</div>
            </div>
            <div class="flex items-center gap-4 text-xs">
              <label class="flex items-center gap-2 cursor-pointer" style="color: var(--text-secondary);">
                <span>已播颜色</span>
                <input
                  type="color"
                  :value="rgbaToHex(String(settings['desktopLyric.style.lyricPlayedColor'] ?? ''), '#56b4ff')"
                  class="w-7 h-7 rounded-lg border-0 bg-transparent cursor-pointer"
                  @input="handlePlayedColor"
                  @change="handlePlayedColor"
                >
              </label>
              <label class="flex items-center gap-2 cursor-pointer" style="color: var(--text-secondary);">
                <span>未播颜色</span>
                <input
                  type="color"
                  :value="rgbaToHex(String(settings['desktopLyric.style.lyricUnplayColor'] ?? ''), '#ffffff')"
                  class="w-7 h-7 rounded-lg border-0 bg-transparent cursor-pointer"
                  @input="handleUnplayColor"
                  @change="handleUnplayColor"
                >
              </label>
            </div>
          </div>
        </section>
      </template>

      <!-- 4. DOWNLOAD SETTINGS -->
      <template v-else-if="activeTab === 'download'">
        <section
          class="py-4 border-b space-y-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="space-y-2">
            <div class="text-sm font-medium">下载保存目录</div>
            <div class="flex items-center gap-2">
              <div
                class="flex-1 min-w-0 h-9 px-3 rounded-xl border text-xs flex items-center truncate"
                style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-secondary);"
                :title="String(settings['download.savePath'] ?? '')"
              >
                {{ settings['download.savePath'] || '未设置' }}
              </div>
              <button
                type="button"
                class="h-9 px-3.5 rounded-xl text-xs font-medium border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0"
                style="border-color: var(--border-subtle); color: var(--text-primary);"
                @click="chooseDownloadDir"
              >
                更改目录
              </button>
              <button
                type="button"
                class="h-9 px-3 rounded-xl text-xs border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0"
                style="border-color: var(--border-subtle); color: var(--text-secondary);"
                @click="openDownloadDir"
              >
                打开
              </button>
            </div>
          </div>

          <div class="pt-3 border-t flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">文件命名格式</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">下载保存到本地时的默认文件名格式</div>
            </div>
            <div class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
              <button
                v-for="fmt in fileNameFormats"
                :key="fmt"
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer transition-all"
                :style="settings['download.fileName'] === fmt
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card); font-weight: 600;'
                  : 'color: var(--text-secondary);'"
                @click="setField('download.fileName', fmt)"
              >
                {{ fmt }}
              </button>
            </div>
          </div>

          <div class="pt-3 border-t flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">最大同时下载数</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">当前 {{ settings['download.maxDownloadNum'] ?? 3 }} 个任务并行</div>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="1"
              :value="Number(settings['download.maxDownloadNum'] ?? 3)"
              class="w-32 h-4 cursor-pointer"
              :style="{ '--range-pct': `${((Number(settings['download.maxDownloadNum'] ?? 3) - 1) / 5) * 100}%` }"
              @change="handleMaxDownloadNum"
            >
          </div>
        </section>

        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div
            v-for="item in downloadBoolItems"
            :key="item.key"
            class="py-4 flex items-center justify-between gap-4"
            style="border-color: var(--border-subtle);"
          >
            <div>
              <div class="text-sm font-medium">{{ item.title }}</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">{{ item.desc }}</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings[item.key])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings[item.key] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool(item.key)"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings[item.key] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
        </section>
      </template>

      <!-- 4.5 HOTKEY SETTINGS -->
      <template v-else-if="activeTab === 'hotkey'">
        <section class="pb-4 border-b space-y-3" style="border-color: var(--border-subtle);">
          <div class="flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-semibold">软件内快捷键</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">窗口处于焦点时生效，点击按键框直接按键盘录入，Esc 取消</div>
            </div>
            <div class="flex items-center gap-2.5 flex-shrink-0">
              <button
                v-if="hotKeyConfig.local.enable"
                type="button"
                class="h-7 px-2.5 rounded-full text-[11px] font-medium border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                style="border-color: var(--border-subtle); color: var(--text-secondary);"
                @click="resetDefaultHotKeys"
              >
                恢复默认
              </button>
              <button
                type="button"
                role="switch"
                :aria-checked="hotKeyConfig.local.enable"
                class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
                :style="{ background: hotKeyConfig.local.enable ? 'var(--accent)' : 'var(--bg-elevated)' }"
                @click="toggleHotKeyScope('local')"
              >
                <span
                  class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                  :class="hotKeyConfig.local.enable ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>

          <div v-if="hotKeyConfig.local.enable" class="divide-y" style="border-color: var(--border-subtle);">
            <div
              v-for="item in allHotKeys.local"
              :key="`local_${item.action}`"
              class="py-2.5 flex items-center justify-between gap-3"
              style="border-color: var(--border-subtle);"
            >
              <span class="text-xs sm:text-sm" style="color: var(--text-primary);">{{ getHotKeyLabel(item.action) }}</span>
              <div class="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  class="min-w-[132px] h-8 px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer text-center"
                  :style="recordingScope === 'local' && recordingAction === item.action
                    ? 'background: var(--accent-soft); border-color: var(--accent); color: var(--accent); font-weight: 600;'
                    : getBoundKey('local', item.action)
                      ? 'background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);'
                      : 'background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-muted);'"
                  @click="startRecordHotKey('local', item)"
                  @keydown.prevent.stop="handleRecordKeydown($event, 'local', item)"
                  @blur="stopRecordHotKey"
                >
                  {{ recordingScope === 'local' && recordingAction === item.action ? '请按下快捷键…' : (formatHotKeyDisplay(getBoundKey('local', item.action)) || '未设置') }}
                </button>
                <button
                  v-if="getBoundKey('local', item.action)"
                  type="button"
                  title="清除快捷键"
                  class="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  style="color: var(--text-muted);"
                  @click="clearHotKey('local', item.action)"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="pt-4 space-y-3">
          <div class="flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-semibold">全局快捷键</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">软件在后台或最小化时也能响应（建议使用组合键如 Ctrl + Alt + 按键）</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="hotKeyConfig.global.enable"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: hotKeyConfig.global.enable ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleHotKeyScope('global')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="hotKeyConfig.global.enable ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>

          <div v-if="hotKeyConfig.global.enable" class="divide-y" style="border-color: var(--border-subtle);">
            <div
              v-for="item in allHotKeys.global"
              :key="`global_${item.action}`"
              class="py-2.5 flex items-center justify-between gap-3"
              style="border-color: var(--border-subtle);"
            >
              <span class="text-xs sm:text-sm" style="color: var(--text-primary);">{{ getHotKeyLabel(item.action) }}</span>
              <div class="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  class="min-w-[132px] h-8 px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer text-center"
                  :style="recordingScope === 'global' && recordingAction === item.action
                    ? 'background: var(--accent-soft); border-color: var(--accent); color: var(--accent); font-weight: 600;'
                    : getBoundKey('global', item.action)
                      ? 'background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);'
                      : 'background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-muted);'"
                  @click="startRecordHotKey('global', item)"
                  @keydown.prevent.stop="handleRecordKeydown($event, 'global', item)"
                  @blur="stopRecordHotKey"
                >
                  {{ recordingScope === 'global' && recordingAction === item.action ? '请按下快捷键…' : (formatHotKeyDisplay(getBoundKey('global', item.action)) || '未设置') }}
                </button>
                <button
                  v-if="getBoundKey('global', item.action)"
                  type="button"
                  title="清除快捷键"
                  class="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  style="color: var(--text-muted);"
                  @click="clearHotKey('global', item.action)"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </template>

      <!-- 5. NETWORK, SYNC & ADVANCED -->
      <template v-else-if="activeTab === 'network'">
        <section
          class="py-4 border-b space-y-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-medium">HTTP 代理</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">通过本地或局域网代理发起网络请求</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings['network.proxy.enable'])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings['network.proxy.enable'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool('network.proxy.enable')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings['network.proxy.enable'] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              v-model="proxyHost"
              type="text"
              placeholder="主机地址，如 127.0.0.1"
              class="sm:col-span-2 h-9 px-3 rounded-xl border text-xs outline-none"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @blur="saveProxy"
            >
            <input
              v-model="proxyPort"
              type="text"
              placeholder="端口，如 7890"
              class="h-9 px-3 rounded-xl border text-xs outline-none"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @blur="saveProxy"
            >
          </div>
        </section>

        <section
          class="py-4 border-b space-y-4"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex items-center justify-between gap-4">
            <div>
              <div class="text-sm font-medium">多端数据同步</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">与移动端 LX Music 同步歌单与收藏列表</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings['sync.enable'])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings['sync.enable'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool('sync.enable')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings['sync.enable'] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
              <button
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer"
                :style="settings['sync.mode'] === 'server'
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card);'
                  : 'color: var(--text-secondary);'"
                @click="setField('sync.mode', 'server')"
              >
                服务端模式
              </button>
              <button
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer"
                :style="settings['sync.mode'] === 'client'
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card);'
                  : 'color: var(--text-secondary);'"
                @click="setField('sync.mode', 'client')"
              >
                客户端模式
              </button>
            </div>
            <input
              v-if="settings['sync.mode'] === 'server'"
              v-model="syncServerPort"
              type="text"
              placeholder="同步端口 (默认 23332)"
              class="h-9 px-3 rounded-xl border text-xs outline-none w-44"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @blur="saveSyncConfig"
            >
            <input
              v-else
              v-model="syncClientHost"
              type="text"
              placeholder="服务端地址，如 http://192.168.1.10:23332"
              class="h-9 px-3 rounded-xl border text-xs outline-none flex-1 min-w-[200px]"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              @blur="saveSyncConfig"
            >
          </div>
        </section>

        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div class="py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-sm font-medium">本地 OpenAPI</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">开放本地 HTTP 控制接口（端口 {{ settings['openAPI.port'] || '23330' }}）</div>
            </div>
            <div class="flex items-center gap-2.5">
              <input
                v-model="openApiPort"
                type="text"
                placeholder="23330"
                class="h-8 px-2.5 rounded-lg border text-xs outline-none w-20 text-center"
                style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
                @blur="saveOpenApiPort"
              >
              <button
                type="button"
                role="switch"
                :aria-checked="Boolean(settings['openAPI.enable'])"
                class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
                :style="{ background: settings['openAPI.enable'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
                @click="toggleBool('openAPI.enable')"
              >
                <span
                  class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                  :class="settings['openAPI.enable'] ? 'translate-x-5' : 'translate-x-0'"
                />
              </button>
            </div>
          </div>

          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">添加歌曲到歌单的位置</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">新收藏或加入的歌曲插入到歌单顶部还是底部</div>
            </div>
            <div class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
              <button
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer"
                :style="settings['list.addMusicLocationType'] === 'top'
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card);'
                  : 'color: var(--text-secondary);'"
                @click="setField('list.addMusicLocationType', 'top')"
              >
                顶部
              </button>
              <button
                type="button"
                class="px-3 py-1 rounded-full font-medium cursor-pointer"
                :style="settings['list.addMusicLocationType'] === 'bottom'
                  ? 'background: var(--bg-card); color: var(--accent); box-shadow: var(--shadow-card);'
                  : 'color: var(--text-secondary);'"
                @click="setField('list.addMusicLocationType', 'bottom')"
              >
                底部
              </button>
            </div>
          </div>

          <div class="py-4 flex items-center justify-between gap-4" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">离开搜索页自动清空搜索框</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">切换到其他页面时重置顶部搜索词</div>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="Boolean(settings['odc.isAutoClearSearchInput'])"
              class="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex-shrink-0"
              :style="{ background: settings['odc.isAutoClearSearchInput'] ? 'var(--accent)' : 'var(--bg-elevated)' }"
              @click="toggleBool('odc.isAutoClearSearchInput')"
            >
              <span
                class="block w-5 h-5 rounded-full bg-white shadow transition-transform"
                :class="settings['odc.isAutoClearSearchInput'] ? 'translate-x-5' : 'translate-x-0'"
              />
            </button>
          </div>
        </section>
      </template>

      <!-- 6. DATA & ABOUT -->
      <template v-else>
        <section
          class="divide-y"
          style="border-color: var(--border-subtle);"
        >
          <div class="py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-sm font-medium">缓存管理</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">
                当前缓存大小：{{ cacheSizeText }}（清理不影响歌单和音源配置）
              </div>
            </div>
            <button
              type="button"
              :disabled="clearingCache"
              class="h-8 px-3.5 rounded-full text-xs font-medium border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-50"
              style="border-color: var(--border-subtle); color: var(--text-primary);"
              @click="handleClearCache"
            >
              {{ clearingCache ? '清理中…' : '清理缓存' }}
            </button>
          </div>

          <div class="py-4 flex flex-wrap items-center justify-between gap-3" style="border-color: var(--border-subtle);">
            <div>
              <div class="text-sm font-medium">歌单与配置备份</div>
              <div class="text-xs mt-0.5" style="color: var(--text-secondary);">导出本地 JSON 备份或从备份恢复歌单与偏好设置</div>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="h-8 px-3.5 rounded-full text-xs font-medium border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                style="border-color: var(--border-subtle); color: var(--text-primary);"
                @click="exportBackupJson"
              >
                导出备份
              </button>
              <label
                class="h-8 px-3.5 rounded-full text-xs font-medium text-white inline-flex items-center cursor-pointer hover:opacity-90"
                style="background: var(--accent);"
              >
                <span>导入备份</span>
                <input type="file" accept=".json,application/json" class="hidden" @change="importBackupJson">
              </label>
            </div>
          </div>
        </section>

        <section
          class="pt-5 border-t space-y-3"
          style="border-color: var(--border-subtle);"
        >
          <div class="flex items-center justify-between">
            <div class="text-sm font-bold">LX Music UR</div>
            <span class="text-xs px-2.5 py-0.5 rounded-full font-medium" style="background: var(--accent-soft); color: var(--accent);">v2.12.6-fixed</span>
          </div>
          <p class="text-xs leading-relaxed" style="color: var(--text-secondary);">
            基于开源项目 lx-music-desktop 进行前端重构的桌面端音乐播放器（Vue 3 + Tailwind CSS + Lucide），保留完整的多音源播放、歌单管理、歌词显示与本地下载能力，带来更轻盈现代的桌面听歌体验。
          </p>
          <div class="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              class="h-8 px-3 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              style="border-color: var(--accent-border); color: var(--accent);"
              @click="openExternalLink('https://github.com/pp031212/lx-music-desktop-ui-refactor')"
            >
              <span>本项目 GitHub</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              class="h-8 px-3 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              style="border-color: var(--border-subtle); color: var(--text-primary);"
              @click="openExternalLink('https://github.com/lyswhut/lx-music-desktop')"
            >
              <span>原项目 lx-music-desktop</span>
              <ExternalLink class="w-3.5 h-3.5" />
            </button>
          </div>
          <p class="text-xs leading-relaxed" style="color: var(--text-muted);">
            衷心感谢原项目作者 lyswhut 及所有开源社区贡献者的长期维护与无私分享，正是有了稳定强大的底层架构，才让这次前端重构成为可能；同时也感谢每一位下载使用、提出建议与反馈问题的朋友。
          </p>
        </section>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sliders, Music2, Subtitles, Download, Keyboard, Globe, Database, PlugZap, X, ExternalLink } from 'lucide-vue-next'
import { computed, onMounted, reactive, ref } from 'vue'
import type { LxBackend } from '@renderer/backend'
import defaultHotKey from '@common/defaultHotKey'
import { openUrl } from '@common/utils/electron'
import { allHotKeys, clearCache, getCacheSize, getHotKeyConfig, getSystemFonts, hotKeySetConfig, hotKeySetEnable, openDirInExplorer } from '@renderer/utils/ipc'

const props = defineProps<{
  backend: LxBackend
  darkMode: boolean
  colorTheme: 'sky' | 'emerald'
  userSources: LX.UserApi.UserApiInfo[]
}>()

const emit = defineEmits<{
  'toggle-dark': []
  'set-color-theme': [theme: 'sky' | 'emerald']
  'open-source-modal': []
  'settings-updated': [patch: Partial<LX.AppSetting>]
  'library-changed': []
  notify: [msg: string]
}>()

const COLOR_THEMES: Array<{ id: 'sky' | 'emerald', name: string, swatch: string }> = [
  { id: 'sky', name: '晴空淡蓝', swatch: 'linear-gradient(135deg, #56b4ff, #3898ec)' },
  { id: 'emerald', name: '翡翠清绿', swatch: 'linear-gradient(135deg, #34d399, #10b981)' },
]

type TabId = 'basic' | 'play' | 'lyric' | 'download' | 'hotkey' | 'network' | 'data'

const tabs: Array<{ id: TabId, label: string, icon: typeof Sliders }> = [
  { id: 'basic', label: '基本与音源', icon: Sliders },
  { id: 'play', label: '播放与歌词', icon: Music2 },
  { id: 'lyric', label: '桌面歌词', icon: Subtitles },
  { id: 'download', label: '下载设置', icon: Download },
  { id: 'hotkey', label: '快捷键', icon: Keyboard },
  { id: 'network', label: '网络与进阶', icon: Globe },
  { id: 'data', label: '数据与关于', icon: Database },
]

const qualityOptions: Array<{ id: LX.Quality, label: string }> = [
  { id: '128k', label: '128k' },
  { id: '320k', label: '320k' },
  { id: 'flac', label: 'FLAC' },
  { id: 'flac24bit', label: 'FLAC 24bit' },
]

const fileNameFormats = ['歌名 - 歌手', '歌手 - 歌名', '歌名'] as const

type BoolSettingKey =
  | 'tray.enable'
  | 'common.tryAutoUpdate'
  | 'player.startupAutoPlay'
  | 'player.isSavePlayTime'
  | 'player.autoSkipOnError'
  | 'player.powerSaveBlocker'
  | 'player.audioVisualization'
  | 'player.isPlayLxlrc'
  | 'playDetail.style.fontWeight'
  | 'player.isShowLyricTranslation'
  | 'player.isShowLyricRoma'
  | 'player.isS2t'
  | 'desktopLyric.enable'
  | 'desktopLyric.isLock'
  | 'desktopLyric.isAlwaysOnTop'
  | 'desktopLyric.fullscreenHide'
  | 'desktopLyric.pauseHide'
  | 'download.isSavePathGroupByListName'
  | 'download.skipExistFile'
  | 'download.isEmbedPic'
  | 'download.isDownloadLrc'
  | 'download.isEmbedLyric'
  | 'download.isUseOtherSource'
  | 'network.proxy.enable'
  | 'sync.enable'
  | 'openAPI.enable'
  | 'odc.isAutoClearSearchInput'

const playBoolItems: Array<{ key: BoolSettingKey, title: string, desc: string }> = [
  { key: 'player.startupAutoPlay', title: '启动时自动播放', desc: '打开软件后自动续播上次队列中的歌曲' },
  { key: 'player.isSavePlayTime', title: '记住播放进度', desc: '下次打开软件时恢复到上次暂停的时间点' },
  { key: 'player.autoSkipOnError', title: '播放出错自动切歌', desc: '当前音源无法获取播放链接时自动跳到下一首' },
  { key: 'player.powerSaveBlocker', title: '播放时防止系统休眠', desc: '保持电脑在听歌过程中不自动进入睡眠状态' },
  { key: 'player.audioVisualization', title: '播放详情页音频可视化', desc: '在播放详情页底部渲染实时音乐频谱' },
  { key: 'player.isPlayLxlrc', title: '启用逐字歌词', desc: '支持卡拉 OK 式逐字推进高亮效果' },
  { key: 'playDetail.style.fontWeight', title: '播放详情页歌词加粗', desc: '让播放详情页的滚动歌词字体加粗显示' },
  { key: 'player.isShowLyricTranslation', title: '显示歌词翻译', desc: '外语歌曲自动附带中文翻译行' },
  { key: 'player.isShowLyricRoma', title: '显示罗马音', desc: '日韩语歌曲自动附带罗马音注音' },
  { key: 'player.isS2t', title: '歌词繁体转简体', desc: '自动将繁体中文歌词转换为简体中文显示' },
]

const lyricBoolItems: Array<{ key: BoolSettingKey, title: string, desc: string }> = [
  { key: 'desktopLyric.enable', title: '开启桌面歌词', desc: '在桌面悬浮显示当前播放歌曲的歌词' },
  { key: 'desktopLyric.isLock', title: '锁定桌面歌词', desc: '锁定后鼠标穿透，防止误触拖动' },
  { key: 'desktopLyric.isAlwaysOnTop', title: '始终置顶', desc: '保持桌面歌词显示在所有其他应用窗口上方' },
  { key: 'desktopLyric.fullscreenHide', title: '全屏应用时自动隐藏', desc: '看视频或玩全屏游戏时自动收起桌面歌词' },
  { key: 'desktopLyric.pauseHide', title: '暂停播放时隐藏', desc: '音乐暂停后自动隐藏桌面歌词悬浮条' },
]

const downloadBoolItems: Array<{ key: BoolSettingKey, title: string, desc: string }> = [
  { key: 'download.isSavePathGroupByListName', title: '按歌单名分文件夹保存', desc: '不同歌单下载的歌曲自动放进各自子目录' },
  { key: 'download.skipExistFile', title: '跳过已存在的文件', desc: '目标路径已有同名音频时直接跳过' },
  { key: 'download.isEmbedPic', title: '内嵌专辑封面', desc: '将歌曲封面写入音频文件元数据' },
  { key: 'download.isDownloadLrc', title: '同时下载 LRC 歌词文件', desc: '在音频同目录下保存同名 .lrc 歌词' },
  { key: 'download.isEmbedLyric', title: '内嵌歌词到音频文件', desc: '将歌词写入音频标签，方便本地播放器读取' },
  { key: 'download.isUseOtherSource', title: '当前源失败时自动换源下载', desc: '下载失败时尝试从其他音源匹配同名歌曲' },
]

const activeTab = ref<TabId>('basic')
const loading = ref(true)
const settings = reactive<Record<string, unknown>>({})
const audioDevices = ref<MediaDeviceInfo[]>([])
const systemFonts = ref<string[]>([])
const cacheSizeText = ref('计算中…')
const clearingCache = ref(false)

const HOTKEY_LABELS: Record<string, string> = {
  common_min: '最小化窗口',
  common_toggle_min: '最小化 / 还原窗口',
  common_toggle_hide: '显示 / 隐藏窗口',
  common_toggle_close: '关闭窗口',
  common_focus_search_input: '聚焦搜索框',
  player_toggle_play: '播放 / 暂停',
  player_prev: '上一首',
  player_next: '下一首',
  player_seekbackward: '快退 5 秒',
  player_seekforward: '快进 5 秒',
  player_volume_up: '增大音量',
  player_volume_down: '减小音量',
  player_volume_mute: '静音 / 取消静音',
  player_music_love: '喜欢当前歌曲',
  player_music_unlove: '取消喜欢当前歌曲',
  player_music_dislike: '不喜欢当前歌曲',
  desktop_lyric_toggle_visible: '显示 / 隐藏桌面歌词',
  desktop_lyric_toggle_lock: '锁定 / 解锁桌面歌词',
  desktop_lyric_toggle_always_top: '桌面歌词置顶切换',
}

const hotKeyConfig = reactive<LX.HotKeyConfigAll>({
  local: { enable: true, keys: {} },
  global: { enable: false, keys: {} },
})
const recordingScope = ref<'local' | 'global' | null>(null)
const recordingAction = ref('')

function getHotKeyLabel(action: string): string {
  return HOTKEY_LABELS[action] ?? action
}

function getBoundKey(scope: 'local' | 'global', action: string): string {
  const keys = hotKeyConfig[scope].keys
  for (const [keyCombo, info] of Object.entries(keys)) {
    if (info?.action === action) return keyCombo
  }
  return ''
}

async function persistHotKeyConfig() {
  const plain = JSON.parse(JSON.stringify(hotKeyConfig)) as LX.HotKeyConfigAll
  await hotKeySetConfig({ action: 'config', data: plain })
}

async function toggleHotKeyScope(scope: 'local' | 'global') {
  hotKeyConfig[scope].enable = !hotKeyConfig[scope].enable
  try {
    await persistHotKeyConfig()
    if (scope === 'global') {
      await hotKeySetEnable(hotKeyConfig.global.enable)
    }
    emit('notify', `${scope === 'local' ? '软件内' : '全局'}快捷键已${hotKeyConfig[scope].enable ? '开启' : '关闭'}`)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '更新快捷键开关失败')
  }
}

const FRIENDLY_KEY_NAMES: Record<string, string> = {
  space: '空格',
  arrowleft: '← 左箭头',
  arrowright: '→ 右箭头',
  arrowup: '↑ 上箭头',
  arrowdown: '↓ 下箭头',
  mod: 'Ctrl',
  ctrl: 'Ctrl',
  control: 'Ctrl',
  alt: 'Alt',
  shift: 'Shift',
  meta: 'Win',
  escape: 'Esc',
  enter: '回车',
  backspace: '退格',
  delete: 'Delete',
  tab: 'Tab',
  pageup: 'PageUp',
  pagedown: 'PageDown',
  home: 'Home',
  end: 'End',
}

function formatHotKeyDisplay(combo: string): string {
  if (!combo) return ''
  return combo
    .split('+')
    .map((part) => {
      const lower = part.trim().toLowerCase()
      if (FRIENDLY_KEY_NAMES[lower]) return FRIENDLY_KEY_NAMES[lower]
      if (/^f\d+$/i.test(lower) || lower.length === 1) return lower.toUpperCase()
      return part
    })
    .join(' + ')
}

function startRecordHotKey(scope: 'local' | 'global', item: LX.HotKey) {
  recordingScope.value = scope
  recordingAction.value = item.action
  window.lx.isEditingHotKey = true
}

function stopRecordHotKey() {
  recordingScope.value = null
  recordingAction.value = ''
  window.lx.isEditingHotKey = false
}

function formatKeyCombo(e: KeyboardEvent): string {
  const ignored = new Set(['Control', 'Shift', 'Alt', 'Meta'])
  if (ignored.has(e.key)) return ''
  const parts: string[] = []
  if (e.ctrlKey || e.metaKey) parts.push('mod')
  if (e.altKey) parts.push('alt')
  if (e.shiftKey) parts.push('shift')
  const mainKey = e.key === ' ' ? 'space' : e.key.toLowerCase()
  parts.push(mainKey)
  return parts.join('+')
}

async function resetDefaultHotKeys() {
  hotKeyConfig.local.enable = true
  hotKeyConfig.local.keys = JSON.parse(JSON.stringify(defaultHotKey.local.keys)) as Record<string, LX.HotKey>
  hotKeyConfig.global.enable = false
  hotKeyConfig.global.keys = {}
  try {
    await persistHotKeyConfig()
    await hotKeySetEnable(false)
    emit('notify', '已恢复默认快捷键（空格播放/暂停，← / → 切歌）')
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '恢复默认失败')
  }
}

async function handleRecordKeydown(e: KeyboardEvent, scope: 'local' | 'global', item: LX.HotKey) {
  if (recordingScope.value !== scope || recordingAction.value !== item.action) return
  if (e.key === 'Escape') {
    stopRecordHotKey()
    return
  }
  if (e.key === 'Backspace' && !e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey) {
    await clearHotKey(scope, item.action)
    stopRecordHotKey()
    return
  }
  const combo = formatKeyCombo(e)
  if (!combo) return
  const keys = hotKeyConfig[scope].keys
  for (const [k, info] of Object.entries(keys)) {
    if (info?.action === item.action) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete keys[k]
    }
  }
  keys[combo] = { name: item.name, action: item.action, type: item.type }
  stopRecordHotKey()
  try {
    await persistHotKeyConfig()
    emit('notify', `已绑定「${getHotKeyLabel(item.action)}」为 ${formatHotKeyDisplay(combo)}`)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '保存快捷键失败')
  }
}

async function clearHotKey(scope: 'local' | 'global', action: string) {
  const keys = hotKeyConfig[scope].keys
  let changed = false
  for (const [k, info] of Object.entries(keys)) {
    if (info?.action === action) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete keys[k]
      changed = true
    }
  }
  if (!changed) return
  try {
    await persistHotKeyConfig()
    emit('notify', `已清除「${getHotKeyLabel(action)}」快捷键`)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '清除快捷键失败')
  }
}

const proxyHost = ref('')
const proxyPort = ref('')
const syncServerPort = ref('23332')
const syncClientHost = ref('')
const openApiPort = ref('23330')

async function setField<K extends keyof LX.AppSetting>(key: K, value: LX.AppSetting[K]) {
  settings[key] = value
  const patch: Partial<LX.AppSetting> = { [key]: value }
  try {
    await props.backend.desktop.updateSettings(patch)
    emit('settings-updated', patch)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '保存设置失败')
  }
}

const DESKTOP_LYRIC_MODE_KEY = 'lx-ur-desktop-lyric-mode'
const desktopLyricMode = ref<'compact' | 'classic'>((() => {
  try {
    const saved = localStorage.getItem(DESKTOP_LYRIC_MODE_KEY)
    if (saved === 'classic' || saved === 'compact') return saved
  } catch {}
  return 'compact'
})())

function setDesktopLyricMode(mode: 'compact' | 'classic') {
  desktopLyricMode.value = mode
  try {
    localStorage.setItem(DESKTOP_LYRIC_MODE_KEY, mode)
  } catch {}
  emit('notify', mode === 'compact' ? '桌面歌词已切换为「简洁悬浮条」' : '桌面歌词已切换为「原版多行」')
}

const desktopLyricFontBold = computed(() => Boolean(settings['desktopLyric.style.isFontWeightFont'] || settings['desktopLyric.style.isFontWeightLine']))

async function toggleDesktopLyricBold() {
  const next = !desktopLyricFontBold.value
  settings['desktopLyric.style.isFontWeightFont'] = next
  settings['desktopLyric.style.isFontWeightLine'] = next
  settings['desktopLyric.style.isFontWeightExtended'] = next
  const patch: Partial<LX.AppSetting> = {
    'desktopLyric.style.isFontWeightFont': next,
    'desktopLyric.style.isFontWeightLine': next,
    'desktopLyric.style.isFontWeightExtended': next,
  }
  try {
    await props.backend.desktop.updateSettings(patch)
    emit('settings-updated', patch)
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '保存设置失败')
  }
}

function toggleBool(key: BoolSettingKey) {
  const next = !settings[key]
  void setField(key, next)
}

function handleUiFontChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value
  void setField('common.font', val)
}

function handleDesktopLyricFontChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value
  void setField('desktopLyric.style.font', val)
}

function handleDeviceChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value
  void setField('player.mediaDeviceId', val)
}

function handleLyricFontSize(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  void setField('desktopLyric.style.fontSize', val)
}

function handleLyricOpacity(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  void setField('desktopLyric.style.opacity', val)
}

function hexToRgba(hex: string): string {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return 'rgba(255, 255, 255, 1)'
  const r = parseInt(clean.slice(0, 2), 16)
  const g = parseInt(clean.slice(2, 4), 16)
  const b = parseInt(clean.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, 1)`
}

function rgbaToHex(rgba: string, fallback = '#56b4ff'): string {
  const trimmed = rgba.trim()
  if (trimmed.startsWith('#') && trimmed.length === 7) return trimmed
  const m = trimmed.match(/\d+/g)
  if (!m || m.length < 3) return fallback
  const toHex = (n: string) => Math.min(255, Math.max(0, Number(n))).toString(16).padStart(2, '0')
  return `#${toHex(m[0])}${toHex(m[1])}${toHex(m[2])}`
}

function handlePlayedColor(e: Event) {
  const hex = (e.target as HTMLInputElement).value
  const rgba = hexToRgba(hex)
  void setField('desktopLyric.style.lyricPlayedColor', rgba)
  try { localStorage.setItem('lx-ur-desktop-lyric-played-color', rgba) } catch {}
}

function handleUnplayColor(e: Event) {
  const hex = (e.target as HTMLInputElement).value
  const rgba = hexToRgba(hex)
  void setField('desktopLyric.style.lyricUnplayColor', rgba)
  try { localStorage.setItem('lx-ur-desktop-lyric-unplay-color', rgba) } catch {}
}

function handleMaxDownloadNum(e: Event) {
  const val = Number((e.target as HTMLInputElement).value)
  void setField('download.maxDownloadNum', val)
}

function openExternalLink(url: string) {
  void openUrl(url)
}

async function chooseDownloadDir() {
  try {
    const res = await props.backend.desktop.selectFiles({
      title: '选择下载保存目录',
      properties: ['openDirectory'],
    })
    if (!res.canceled && res.filePaths[0]) {
      await setField('download.savePath', res.filePaths[0])
      emit('notify', '已更新下载目录')
    }
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '选择目录失败')
  }
}

async function openDownloadDir() {
  const dir = String(settings['download.savePath'] ?? '')
  if (!dir) return
  try {
    await openDirInExplorer(dir)
  } catch {
    emit('notify', '打开目录失败')
  }
}

async function saveProxy() {
  const patch: Partial<LX.AppSetting> = {
    'network.proxy.host': proxyHost.value.trim(),
    'network.proxy.port': proxyPort.value.trim(),
  }
  settings['network.proxy.host'] = patch['network.proxy.host']
  settings['network.proxy.port'] = patch['network.proxy.port']
  await props.backend.desktop.updateSettings(patch)
  emit('settings-updated', patch)
}

async function saveSyncConfig() {
  const patch: Partial<LX.AppSetting> = {
    'sync.server.port': syncServerPort.value.trim() || '23332',
    'sync.client.host': syncClientHost.value.trim(),
  }
  await props.backend.desktop.updateSettings(patch)
  emit('settings-updated', patch)
}

async function saveOpenApiPort() {
  const port = openApiPort.value.trim() || '23330'
  settings['openAPI.port'] = port
  await props.backend.desktop.updateSettings({ 'openAPI.port': port })
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  let idx = 0
  let v = bytes
  while (v >= 1024 && idx < units.length - 1) {
    v /= 1024
    idx++
  }
  return `${v.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`
}

async function refreshCacheSize() {
  try {
    const size = await getCacheSize()
    cacheSizeText.value = formatBytes(size)
  } catch {
    cacheSizeText.value = '未知'
  }
}

async function handleClearCache() {
  clearingCache.value = true
  try {
    await clearCache()
    await refreshCacheSize()
    emit('notify', '缓存已清理')
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '清理缓存失败')
  } finally {
    clearingCache.value = false
  }
}

async function exportBackupJson() {
  try {
    const allPlaylists = props.backend.library.getPlaylists()
    const listsWithTracks: Array<{ id: string, name: string, tracks: LX.Music.MusicInfo[] }> = []
    for (const pl of allPlaylists) {
      const tracks = await props.backend.library.getTracks(pl.id)
      listsWithTracks.push({ id: pl.id, name: pl.name, tracks })
    }
    const payload = {
      app: 'LX Music UR',
      exportedAt: new Date().toISOString(),
      settings: await props.backend.desktop.getSettings(),
      playlists: listsWithTracks,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lx-music-ur-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    emit('notify', '已导出备份文件')
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '导出备份失败')
  }
}

async function importBackupJson(e: Event) {
  const input = e.target as HTMLInputElement | null
  const file = input?.files?.[0]
  if (!file) return
  try {
    const text = await file.text()
    const data = JSON.parse(text) as {
      settings?: Partial<LX.AppSetting>
      playlists?: Array<{ id: string, name: string, tracks: LX.Music.MusicInfo[] }>
    }
    if (data.settings) {
      await props.backend.desktop.updateSettings(data.settings)
      Object.assign(settings, data.settings)
      emit('settings-updated', data.settings)
    }
    if (Array.isArray(data.playlists)) {
      const existing = props.backend.library.getPlaylists()
      for (const pl of data.playlists) {
        if (!Array.isArray(pl.tracks) || !pl.tracks.length) continue
        const plainTracks = JSON.parse(JSON.stringify(pl.tracks)) as LX.Music.MusicInfo[]
        if (pl.id === props.backend.library.defaultId || pl.id === props.backend.library.favoritesId) {
          await props.backend.library.addTracks(pl.id, plainTracks)
        } else {
          const match = existing.find((x: { id: string, name: string }) => x.name === pl.name)
          const targetId = match ? match.id : await props.backend.library.createPlaylist(pl.name)
          await props.backend.library.addTracks(targetId, plainTracks)
        }
      }
      emit('library-changed')
    }
    emit('notify', '备份已成功导入')
  } catch (err) {
    emit('notify', err instanceof Error ? err.message : '导入备份失败，请确认 JSON 格式正确')
  } finally {
    if (input) input.value = ''
  }
}

onMounted(async() => {
  void getSystemFonts().then((fonts) => {
    systemFonts.value = Array.from(new Set(fonts.map(f => f.replace(/^["']|["']$/g, '').trim()).filter(Boolean)))
  }).catch(() => {})
  try {
    const loaded = await props.backend.desktop.getSettings()
    Object.assign(settings, loaded)
    proxyHost.value = String(loaded['network.proxy.host'] ?? '')
    proxyPort.value = String(loaded['network.proxy.port'] ?? '')
    syncServerPort.value = String(loaded['sync.server.port'] ?? '23332')
    syncClientHost.value = String(loaded['sync.client.host'] ?? '')
    openApiPort.value = String(loaded['openAPI.port'] ?? '23330')
  } catch {
    emit('notify', '读取设置失败')
  } finally {
    loading.value = false
  }
  void refreshCacheSize()
  try {
    const hk = await getHotKeyConfig()
    if (hk?.local) {
      hotKeyConfig.local.enable = Boolean(hk.local.enable)
      hotKeyConfig.local.keys = { ...hk.local.keys }
    }
    if (hk?.global) {
      hotKeyConfig.global.enable = Boolean(hk.global.enable)
      hotKeyConfig.global.keys = { ...hk.global.keys }
    }
  } catch {}
  try {
    const list = await navigator.mediaDevices.enumerateDevices()
    audioDevices.value = list.filter(d => d.kind === 'audiooutput' && d.deviceId !== 'default')
  } catch {}
})
</script>
