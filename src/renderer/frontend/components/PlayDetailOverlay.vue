<template>
  <div
    class="fixed inset-0 h-screen w-screen z-50 flex flex-col text-white overflow-hidden overscroll-none transition-all duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    :class="open ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-full opacity-0 pointer-events-none'"
    @click="settingsOpen = false"
  >
    <!-- Dynamic Ambient Blurred Background -->
    <div
      class="absolute inset-0 transition-all duration-700"
      style="background: radial-gradient(circle at 20% 30%, #0f766e 0%, #0f172a 55%, #090d16 100%);"
    >
      <img
        v-if="dynamicBg && cover"
        :src="cover"
        alt=""
        class="w-full h-full object-cover scale-125 blur-3xl opacity-75"
      >
    </div>
    <div class="absolute inset-0 backdrop-blur-3xl bg-black/50" />
    <AudioVisualizer v-if="audioVisualization" :active="open && audioVisualization" :playing="playing" />

    <!-- Top Header: Centered Lyrics/Comments toggle, right-side collapse + window controls -->
    <div class="relative z-10 h-16 px-6 flex items-center justify-between flex-shrink-0 drag-region">
      <div class="w-28 flex-shrink-0" />

      <div class="no-drag flex items-center p-1 rounded-full bg-white/10 border border-white/15 backdrop-blur-md">
        <button
          type="button"
          class="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer"
          :class="activeTab === 'lyrics' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/80 hover:text-white'"
          @click="activeTab = 'lyrics'"
        >
          歌词
        </button>
        <button
          type="button"
          class="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer"
          :class="activeTab === 'comments' ? 'bg-white text-slate-900 shadow-sm' : 'text-white/80 hover:text-white'"
          @click="openCommentsTab"
        >
          评论
        </button>
      </div>

      <div class="no-drag w-28 flex items-center justify-end gap-1 flex-shrink-0">
        <button
          type="button"
          aria-label="收起播放详情"
          title="收起播放详情"
          class="no-drag w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          @click.stop="emit('update:open', false)"
        >
          <ChevronDown class="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="最小化"
          title="最小化"
          class="no-drag w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          @click.stop="backend.desktop.minimize()"
        >
          <Minus class="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="关闭窗口"
          title="关闭窗口"
          class="no-drag w-8 h-8 rounded-full hover:bg-rose-500 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          @click.stop="backend.desktop.close()"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Persistent Left-Right Split -->
    <div class="relative z-10 flex-1 min-h-0 px-5 sm:px-8 lg:px-10 py-4 grid grid-cols-12 gap-6 sm:gap-10 items-center w-full max-w-[1440px] mx-auto">
      <!-- Left: Frosted Card + Solid Circular Vinyl (No center hole) -->
      <div class="col-span-5 flex flex-col items-center justify-center min-w-0">
        <div
          role="button"
          tabindex="0"
          :title="playing ? '点击暂停' : '点击播放'"
          :aria-label="playing ? '暂停播放' : '开始播放'"
          class="relative w-48 h-48 sm:w-64 sm:h-64 md:w-[300px] md:h-[300px] lg:w-80 lg:h-80 rounded-3xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-2xl flex items-center justify-center p-4 sm:p-5 cursor-pointer select-none transition-transform active:scale-[0.985]"
          @click="emit('toggle-play')"
          @keydown.enter.prevent="emit('toggle-play')"
          @keydown.space.prevent="emit('toggle-play')"
        >
          <span class="absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-white/35" />
          <span class="absolute bottom-3 left-3 w-1.5 h-1.5 rounded-full bg-white/35" />
          <span class="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-white/35" />

          <!-- Matte Obsidian Turntable Tonearm (Option C) -->
          <svg
            viewBox="0 0 112 156"
            aria-hidden="true"
            class="pointer-events-none absolute top-0.5 right-0.5 sm:top-1.5 sm:right-1.5 w-[88px] sm:w-[104px] md:w-[116px] h-auto z-20 transition-transform duration-500 ease-out"
            :style="{
              transformOrigin: '78.5% 21.8%',
              transform: playing ? 'rotate(15deg)' : 'rotate(-16deg)',
              filter: 'drop-shadow(0 8px 14px rgba(0, 0, 0, 0.45))',
            }"
          >
            <defs>
              <linearGradient id="urObsidianArm" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#1e293b" />
                <stop offset="45%" stop-color="#475569" />
                <stop offset="100%" stop-color="#0f172a" />
              </linearGradient>
            </defs>
            <circle cx="88" cy="34" r="15" fill="#0f172a" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" />
            <circle cx="88" cy="34" r="7.5" fill="#1e293b" stroke="rgba(255,255,255,0.28)" stroke-width="0.9" />
            <circle cx="88" cy="34" r="2.2" fill="#e2e8f0" />
            <path d="M 88 34 L 83 92 Q 81 106 62 126" fill="none" stroke="url(#urObsidianArm)" stroke-width="4.4" stroke-linecap="round" />
            <path d="M 87.3 36 L 82.3 92 Q 80.5 105 62 125" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.9" stroke-linecap="round" />
            <g transform="translate(57, 130) rotate(42)">
              <rect x="-5.5" y="-9" width="11" height="19" rx="3.5" fill="#0f172a" stroke="rgba(255,255,255,0.3)" stroke-width="0.9" />
              <rect x="-3" y="4" width="6" height="2" rx="1" fill="rgba(255,255,255,0.55)" />
            </g>
          </svg>

          <div
            class="w-36 h-36 sm:w-52 sm:h-52 md:w-60 md:h-60 lg:w-64 lg:h-64 rounded-full bg-slate-950 p-3 sm:p-4 shadow-2xl relative flex items-center justify-center border-4 border-white/10"
            :class="playing ? 'vinyl-spinning' : 'vinyl-paused'"
          >
            <div class="absolute inset-2 rounded-full border border-white/10 pointer-events-none" />
            <div class="absolute inset-4 sm:inset-5 rounded-full border border-white/5 pointer-events-none" />
            <div
              class="w-full h-full rounded-full overflow-hidden flex items-center justify-center text-white font-bold text-3xl shadow-inner"
              :style="!cover ? { background: getCoverGradient(trackId || title) } : undefined"
            >
              <img v-if="cover" :src="cover" alt="" class="w-full h-full object-cover">
              <span v-else>{{ (title || '♪').slice(0, 1) }}</span>
            </div>
          </div>
        </div>

        <div class="mt-5 text-center w-full max-w-[480px] px-1">
          <MarqueeText
            :text="title || '未在播放'"
            center
            text-class="text-base sm:text-xl md:text-2xl font-bold tracking-tight"
          />
          <MarqueeText
            v-if="subtitle"
            :text="subtitle"
            center
            text-class="text-xs sm:text-sm text-white/70"
            class="mt-1"
          />
          <div
            v-if="playerStatusText"
            class="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border"
            :class="isPlayerStatusError ? 'bg-rose-500/20 border-rose-400/35 text-rose-200' : 'bg-white/10 border-white/15 text-white/90'"
          >
            <AlertCircle v-if="isPlayerStatusError" class="w-3.5 h-3.5 flex-shrink-0 text-rose-300" />
            <Loader2 v-else class="w-3.5 h-3.5 flex-shrink-0 animate-spin" style="color: var(--accent-bright);" />
            <span class="truncate max-w-[320px]">{{ playerStatusText }}</span>
          </div>
        </div>
      </div>

      <!-- Right: Scrollbar-free Lyrics OR Read-only Comments -->
      <div
        class="col-span-7 h-full max-h-[420px] flex flex-col min-h-0 min-w-0"
        :class="activeTab === 'lyrics' && lrcAlign === 'center' ? 'px-3 sm:px-5' : 'pl-4 sm:pl-10 lg:pl-14'"
      >
        <!-- Lyrics Panel (scroll/drag seek guide line + auto snap-back even when paused) -->
        <div v-if="activeTab === 'lyrics'" class="relative flex-1 flex flex-col min-h-0">
          <!-- Center Seek Guide Line (appears while scrolling/dragging lyrics) -->
          <div
            v-if="lrcScrubbing && lrcScrubIndex !== null && lyrics[lrcScrubIndex]"
            class="pointer-events-none absolute inset-x-0 top-[42%] -translate-y-1/2 z-20 flex items-center gap-2.5 pr-1"
          >
            <span class="text-[11px] font-medium tabular-nums text-white/75 bg-black/35 px-2 py-0.5 rounded-full backdrop-blur-sm">
              {{ formatTime(lyrics[lrcScrubIndex].time / 1000) }}
            </span>
            <div class="flex-1 h-px bg-white/15" />
            <button
              type="button"
              title="跳转到此句播放"
              class="pointer-events-auto w-7 h-7 rounded-full text-white flex items-center justify-center shadow-md cursor-pointer transition-transform hover:opacity-90 active:scale-95"
              style="background: var(--accent);"
              @click.stop="confirmLyricScrubSeek"
            >
              <Play class="w-3.5 h-3.5 fill-current ml-0.5" />
            </button>
          </div>

          <div
            ref="lyricsBox"
            class="relative flex-1 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar space-y-5 py-28"
            :class="[
              lrcAlign === 'center' ? 'text-center px-[7%]' : 'text-left pr-[13%]',
              !lrcSelectMode && lrcDragging ? 'cursor-grabbing' : !lrcSelectMode ? 'cursor-grab' : 'cursor-text',
            ]"
            :style="{
              userSelect: lrcSelectMode ? 'text' : 'none',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 86%, transparent 100%)',
            }"
            @wheel.passive="onLyricsUserScroll"
            @scroll.passive="onLyricsContainerScroll"
            @mousedown="onLyricsMouseDown"
          >
            <template v-if="lyrics.length">
              <div
                v-for="(line, idx) in props.lyrics"
                :key="idx"
                :data-lrc-idx="idx"
                class="leading-relaxed break-words will-change-transform"
                :class="[
                  lrcFontWeight ? 'font-bold' : 'font-normal',
                  lrcSelectMode ? 'cursor-text' : 'cursor-pointer',
                  idx === displayLyricIndex ? 'text-white' : lrcScrubbing && idx === lrcScrubIndex ? 'text-white/85' : 'text-white/45 hover:text-white/75',
                ]"
                :style="{
                  fontSize: `${Math.max(15, lrcFontSize - 2)}px`,
                  transformOrigin: lrcAlign === 'center' ? 'center center' : 'left center',
                  transform: idx === displayLyricIndex ? 'scale(1.12)' : 'scale(1)',
                  opacity: idx === displayLyricIndex ? 1 : lrcScrubbing && idx === lrcScrubIndex ? 0.9 : Math.abs(Number(idx) - displayLyricIndex) === 1 ? 0.56 : 0.36,
                  transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease, color 180ms ease',
                }"
                @dblclick="onLyricLineClick(line, Number(idx))"
              >
                <div v-if="isWordLyricEnabled && lineWordMap[Number(idx)]?.length">
                  <span
                    v-for="(w, wi) in lineWordMap[Number(idx)]"
                    :key="wi"
                    class="inline bg-no-repeat"
                    :style="wordSweepStyle(w, Number(idx))"
                  >{{ w.text }}</span>
                </div>
                <div v-else>{{ stripWordTags(line.text) }}</div>
                <template v-if="line.extendedLyrics && line.extendedLyrics.length">
                  <div
                    v-for="(ext, extIdx) in line.extendedLyrics"
                    :key="String(extIdx)"
                    class="text-[0.72em] opacity-75 mt-1"
                    :class="lrcFontWeight ? 'font-semibold' : 'font-normal'"
                  >
                    {{ stripWordTags(ext) }}
                  </div>
                </template>
              </div>
            </template>
            <div v-else class="py-16 text-sm text-white/50">暂无歌词</div>
          </div>
        </div>

        <!-- Read-only Comments Panel (flat editorial layout directly on ambient backdrop) -->
        <div
          v-else
          class="flex-1 flex flex-col min-h-0"
        >
          <div class="flex items-center justify-between pb-2.5 border-b border-white/10 flex-shrink-0">
            <div class="flex items-center gap-5 text-sm">
              <button
                type="button"
                class="pb-2 -mb-[11px] border-b-2 transition-colors cursor-pointer inline-flex items-baseline gap-1.5"
                :class="commentMode === 'hot' ? 'text-white font-semibold' : 'border-transparent text-white/55 hover:text-white/85'"
                :style="commentMode === 'hot' ? { borderColor: 'var(--accent-bright)' } : undefined"
                @click="switchCommentMode('hot')"
              >
                <span>精彩评论</span>
                <span v-if="hotCommentTotal > 0" class="text-[11px] font-normal tabular-nums opacity-65">{{ hotCommentTotal }}</span>
              </button>
              <button
                type="button"
                class="pb-2 -mb-[11px] border-b-2 transition-colors cursor-pointer inline-flex items-baseline gap-1.5"
                :class="commentMode === 'latest' ? 'text-white font-semibold' : 'border-transparent text-white/55 hover:text-white/85'"
                :style="commentMode === 'latest' ? { borderColor: 'var(--accent-bright)' } : undefined"
                @click="switchCommentMode('latest')"
              >
                <span>最新评论</span>
                <span v-if="latestCommentTotal > 0" class="text-[11px] font-normal tabular-nums opacity-65">{{ latestCommentTotal }}</span>
              </button>
            </div>
            <span class="text-[11px] text-white/40">仅支持查看</span>
          </div>

          <div
            ref="commentsBox"
            class="flex-1 overflow-y-auto no-scrollbar divide-y divide-white/[0.08] pr-1"
            @scroll="onCommentsScroll"
          >
            <div v-if="commentsLoading" class="py-12 text-center text-xs text-white/50">加载评论中…</div>
            <div v-else-if="commentsError" class="py-12 text-center text-xs text-white/50">{{ commentsError }}</div>
            <div v-else-if="!comments.length" class="py-12 text-center text-xs text-white/50">暂无评论</div>
            <template v-else>
              <article
                v-for="(c, idx) in comments"
                :key="c.id ?? idx"
                class="py-4 first:pt-3.5"
              >
                <div class="flex items-center justify-between gap-3 text-xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-7 h-7 rounded-full overflow-hidden bg-white/10 flex items-center justify-center flex-shrink-0 text-[11px] font-semibold text-white/75">
                      <img
                        v-if="normalizeImgUrl(c.avatar)"
                        :src="normalizeImgUrl(c.avatar)"
                        alt=""
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        class="w-full h-full object-cover"
                        @error="onCommentImgError"
                      >
                      <span v-else>{{ (c.userName || '?').slice(0, 1) }}</span>
                    </div>
                    <span class="font-medium text-white/90 truncate">{{ c.userName }}</span>
                    <span v-if="c.location" class="text-[11px] text-white/35 flex-shrink-0">{{ c.location }}</span>
                  </div>
                  <span class="text-[11px] text-white/40 tabular-nums flex-shrink-0">{{ c.timeStr || '' }}</span>
                </div>
                <p v-if="c.text" class="text-[13px] sm:text-sm text-white/80 mt-2 pl-9 leading-relaxed whitespace-pre-wrap">{{ c.text }}</p>
                <div v-if="c.images && c.images.length" class="mt-2.5 pl-9 flex flex-wrap gap-2">
                  <img
                    v-for="(imgUrl, imgIdx) in c.images"
                    :key="String(imgIdx)"
                    :src="normalizeImgUrl(imgUrl)"
                    alt=""
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="max-h-36 max-w-[200px] rounded-lg object-cover border border-white/10 bg-white/5 cursor-pointer hover:opacity-90 transition-opacity"
                    @click="previewCommentImage = normalizeImgUrl(imgUrl)"
                    @error="onCommentImgError"
                  >
                </div>
                <div v-if="c.reply && c.reply.length" class="mt-2.5 ml-9 pl-3 border-l border-white/15 space-y-2">
                  <div v-for="(r, rIdx) in c.reply" :key="r.id ?? String(rIdx)" class="text-xs text-white/65 leading-relaxed">
                    <span class="font-medium text-white/80">{{ r.userName }}：</span>
                    <span class="whitespace-pre-wrap">{{ r.text }}</span>
                    <div v-if="r.images && r.images.length" class="mt-1.5 flex flex-wrap gap-1.5">
                      <img
                        v-for="(rImg, rImgIdx) in r.images"
                        :key="String(rImgIdx)"
                        :src="normalizeImgUrl(rImg)"
                        alt=""
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        class="max-h-28 max-w-[160px] rounded-lg object-cover border border-white/10 bg-white/5 cursor-pointer"
                        @click="previewCommentImage = normalizeImgUrl(rImg)"
                        @error="onCommentImgError"
                      >
                    </div>
                  </div>
                </div>
                <div v-if="c.likedCount != null" class="mt-2 flex items-center justify-end gap-1 text-[11px] text-white/45 tabular-nums">
                  <ThumbsUp class="w-3 h-3" />
                  <span>{{ c.likedCount }}</span>
                </div>
              </article>
              <div class="py-5 text-center text-xs text-white/45">
                <span v-if="commentsLoadingMore">正在加载更多评论…</span>
                <button
                  v-else-if="commentsHasMore"
                  type="button"
                  class="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-white/75 transition-colors cursor-pointer"
                  @click="loadMoreComments"
                >
                  加载更多评论
                </button>
                <span v-else>已加载全部评论</span>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Controls -->
    <div class="relative z-10 px-5 sm:px-8 lg:px-10 pb-6 pt-3 w-full max-w-[1440px] mx-auto flex-shrink-0">
      <div class="flex items-center gap-3 mb-4">
        <span class="text-xs text-white/60 tabular-nums w-10 text-right">{{ formatTime(position) }}</span>
        <div class="flex-1 h-4 flex items-center cursor-pointer relative group" @click="onProgressClick">
          <div class="w-full h-1 group-hover:h-1.5 rounded-full bg-white/20 overflow-hidden transition-all">
            <div class="h-full rounded-full transition-all duration-150" :style="{ width: `${progressPct}%`, background: 'var(--accent-bright)' }" />
          </div>
          <span
            class="absolute top-1/2 w-3.5 h-3.5 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md ring-2 ring-white/30"
            :style="{ left: `${progressPct}%`, background: 'var(--accent-bright)' }"
          />
        </div>
        <span class="text-xs text-white/60 tabular-nums w-10">{{ formatTime(duration) }}</span>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex-1 flex items-center gap-2 min-w-0">
          <button
            type="button"
            class="h-9 px-3 rounded-full bg-white/10 hover:bg-white/20 flex items-center gap-1.5 text-xs font-medium transition-all"
            :style="liked ? 'color: #fb7185;' : 'color: #ffffff;'"
            @click="emit('toggle-like')"
          >
            <Heart class="w-4 h-4 transition-transform" :class="liked ? 'fill-current ur-heart-pop' : ''" />
            <span class="hidden sm:inline">{{ liked ? '已喜欢' : '喜欢' }}</span>
          </button>
        </div>

        <div class="flex items-center gap-5">
          <button
            type="button"
            aria-label="上一首"
            class="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            @click="emit('prev')"
          >
            <SkipBack class="w-5 h-5 fill-current" />
          </button>
          <button
            type="button"
            aria-label="播放/暂停"
            class="w-12 h-12 rounded-full bg-white text-slate-900 hover:scale-105 active:scale-95 flex items-center justify-center shadow-lg transition-transform"
            @click="emit('toggle-play')"
          >
            <Loader2 v-if="isPlayerStatusLoading && !playing" class="w-6 h-6 animate-spin" />
            <Pause v-else-if="playing" class="w-6 h-6 fill-current" />
            <Play v-else class="w-6 h-6 fill-current ml-0.5" />
          </button>
          <button
            type="button"
            aria-label="下一首"
            class="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            @click="emit('next')"
          >
            <SkipForward class="w-5 h-5 fill-current" />
          </button>
        </div>

        <div class="flex-1 flex items-center justify-end gap-1.5 sm:gap-2 relative min-w-0">
          <div class="hidden md:flex items-center gap-1.5 px-1.5" @wheel.prevent="onVolumeWheel">
            <button
              type="button"
              aria-label="静音"
              class="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
              @click="emit('toggle-mute')"
            >
              <VolumeX v-if="muted || volume === 0" class="w-4 h-4" />
              <Volume2 v-else class="w-4 h-4" />
            </button>
            <input
              type="range"
              min="0"
              max="100"
              :value="muted ? 0 : Math.round(volume * 100)"
              class="w-20 h-4 cursor-pointer"
              :style="{ '--range-pct': `${muted ? 0 : Math.round(volume * 100)}%`, '--range-fill': 'var(--accent-bright)', '--range-track': 'rgba(255, 255, 255, 0.22)' }"
              @input="emit('set-volume', Number(($event.target as HTMLInputElement).value) / 100)"
            >
            <span class="text-[11px] tabular-nums w-8 text-right select-none text-white/75">
              {{ muted ? 0 : Math.round(volume * 100) }}%
            </span>
          </div>

          <button
            type="button"
            :title="desktopLrc ? '关闭桌面歌词' : '开启桌面歌词'"
            aria-label="切换桌面歌词"
            class="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            :style="desktopLrc ? { color: 'var(--accent-bright)', background: 'rgba(255,255,255,0.12)' } : { color: '#ffffff' }"
            @click="emit('toggle-desktop-lrc')"
          >
            <Subtitles class="w-4 h-4" />
          </button>

          <button
            type="button"
            title="音效设置（均衡器 / 混响 / 倍速）"
            class="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors relative"
            @click="emit('open-sound-effect')"
          >
            <AudioWaveform class="w-4 h-4" />
            <span v-if="soundEffectActive" class="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style="background: var(--accent-bright);" />
          </button>

          <button
            type="button"
            title="切换播放模式"
            class="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            @click="emit('cycle-mode')"
          >
            <Shuffle v-if="playMode === 1" class="w-4 h-4" />
            <Repeat1 v-else-if="playMode === 2" class="w-4 h-4" />
            <Repeat v-else class="w-4 h-4" />
          </button>

          <button
            type="button"
            title="播放队列"
            class="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            @click="emit('open-queue')"
          >
            <ListMusic class="w-4 h-4" />
          </button>

          <button
            type="button"
            title="播放页设置"
            class="h-9 px-3.5 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap flex-shrink-0 transition-colors"
            @click.stop="settingsOpen = !settingsOpen"
          >
            <SlidersHorizontal class="w-4 h-4 flex-shrink-0" />
            <span class="hidden sm:inline whitespace-nowrap">设置</span>
          </button>

          <!-- PlayDetail Settings Popover -->
          <div
            v-if="settingsOpen"
            class="absolute bottom-12 right-0 w-64 rounded-2xl bg-slate-900/95 border border-white/15 backdrop-blur-xl shadow-2xl p-3 text-xs space-y-2.5"
            @click.stop
          >
            <div class="text-[11px] font-semibold text-white/50 px-1">播放详情页设置</div>
            <div class="flex items-center justify-between px-1">
              <span class="text-white/85">歌词字号</span>
              <div class="inline-flex items-center gap-1.5 bg-white/10 rounded-full p-0.5">
                <button type="button" class="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center" @click="lrcFontSize = Math.max(16, lrcFontSize - 2)">A-</button>
                <span class="w-8 text-center tabular-nums text-white/90">{{ lrcFontSize }}px</span>
                <button type="button" class="w-6 h-6 rounded-full hover:bg-white/15 flex items-center justify-center" @click="lrcFontSize = Math.min(32, lrcFontSize + 2)">A+</button>
              </div>
            </div>
            <div class="flex items-center justify-between px-1">
              <span class="text-white/85">歌词对齐</span>
              <div class="inline-flex bg-white/10 rounded-full p-0.5 text-[11px]">
                <button type="button" class="px-2.5 py-0.5 rounded-full" :class="lrcAlign === 'left' ? 'bg-white text-slate-900 font-medium' : 'text-white/75'" @click="lrcAlign = 'left'">靠左</button>
                <button type="button" class="px-2.5 py-0.5 rounded-full" :class="lrcAlign === 'center' ? 'bg-white text-slate-900 font-medium' : 'text-white/75'" @click="lrcAlign = 'center'">居中</button>
              </div>
            </div>
            <div class="px-1 space-y-1.5 pt-1 border-t border-white/10">
              <div class="flex items-center justify-between">
                <span class="text-white/85">歌词偏移</span>
                <span class="tabular-nums text-[11px] font-medium" :style="userLyricOffset !== 0 ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.55)' }">
                  {{ formattedLyricOffset }}
                </span>
              </div>
              <div class="grid grid-cols-5 gap-1 text-[11px]">
                <button type="button" title="延后 0.5 秒" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 cursor-pointer tabular-nums" @click="adjustLyricOffset(-500)">-0.5s</button>
                <button type="button" title="延后 0.1 秒" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 cursor-pointer tabular-nums" @click="adjustLyricOffset(-100)">-0.1s</button>
                <button type="button" title="重置歌词偏移" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/75 cursor-pointer" @click="resetLyricOffset">重置</button>
                <button type="button" title="提前 0.1 秒" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 cursor-pointer tabular-nums" @click="adjustLyricOffset(100)">+0.1s</button>
                <button type="button" title="提前 0.5 秒" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/85 cursor-pointer tabular-nums" @click="adjustLyricOffset(500)">+0.5s</button>
              </div>
              <p class="text-[10px] text-white/45">正值提前显示，负值延后显示（同步桌面歌词）</p>
            </div>
            <div class="border-t border-white/10 pt-1.5 space-y-0.5">
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center justify-between text-left" @click="toggleLrcFontWeight">
                <span class="flex items-center gap-2"><Bold class="w-3.5 h-3.5" /> 歌词加粗</span>
                <span :style="lrcFontWeight ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.5)' }">{{ lrcFontWeight ? '开' : '关' }}</span>
              </button>
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center justify-between text-left" @click="lrcSelectMode = !lrcSelectMode">
                <span class="flex items-center gap-2"><TextSelect class="w-3.5 h-3.5" /> 歌词自由划词复制</span>
                <span :style="lrcSelectMode ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.5)' }">{{ lrcSelectMode ? '开' : '关' }}</span>
              </button>
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center justify-between text-left" @click="dynamicBg = !dynamicBg">
                <span class="flex items-center gap-2"><Palette class="w-3.5 h-3.5" /> 动态模糊背景</span>
                <span :style="dynamicBg ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.5)' }">{{ dynamicBg ? '开' : '关' }}</span>
              </button>
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center justify-between text-left" @click="emit('toggle-audio-visualization')">
                <span class="flex items-center gap-2"><BarChart3 class="w-3.5 h-3.5" /> 音频可视化</span>
                <span :style="audioVisualization ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.5)' }">{{ audioVisualization ? '开' : '关' }}</span>
              </button>
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center justify-between text-left" @click="emit('toggle-desktop-lrc')">
                <span class="flex items-center gap-2"><Subtitles class="w-3.5 h-3.5" /> 桌面歌词</span>
                <span :style="desktopLrc ? { color: 'var(--accent-bright)' } : { color: 'rgba(255,255,255,0.5)' }">{{ desktopLrc ? '开' : '关' }}</span>
              </button>
              <button type="button" class="w-full px-2 py-1.5 rounded-xl hover:bg-white/10 flex items-center gap-2 text-left text-white/85" @click="copyAllLyrics">
                <ClipboardCopy class="w-3.5 h-3.5" /> 复制完整歌词
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Comment Image Preview Lightbox -->
    <div
      v-if="previewCommentImage"
      class="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 cursor-zoom-out"
      @click="previewCommentImage = ''"
    >
      <img
        :src="previewCommentImage"
        alt=""
        referrerpolicy="no-referrer"
        class="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ChevronDown,
  Minus,
  X,
  Heart,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  AudioWaveform,
  BarChart3,
  Repeat,
  Repeat1,
  Shuffle,
  ListMusic,
  SlidersHorizontal,
  Bold,
  TextSelect,
  Palette,
  Subtitles,
  ClipboardCopy,
  ThumbsUp,
  Loader2,
  AlertCircle,
} from 'lucide-vue-next'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import type { LxBackend } from '@renderer/backend'
import { copyText, formatTime, getCoverGradient } from '../sources'
import AudioVisualizer from './AudioVisualizer.vue'
import MarqueeText from './MarqueeText.vue'
import { musicInfo, status as livePlayerStatus } from '@renderer/store/player/state'
import { lyric as liveLyricStore } from '@renderer/store/player/lyric'
import { setLyricOffset } from '@renderer/core/lyric'
import { appSetting, updateSetting } from '@renderer/store/setting'
import { getCurrentTime as getAudioCurrentTime } from '@renderer/plugins/player'

interface LyricLine {
  text: string
  time: number
  extendedLyrics?: string[]
}

interface CommentItem {
  id?: string | number | null
  text: string
  userName: string
  avatar?: string | null
  images?: string[]
  location?: string
  timeStr?: string | null
  likedCount?: number | null
  reply?: CommentItem[]
}

const props = defineProps<{
  open: boolean
  backend: LxBackend
  track?: LX.Music.MusicInfo
  trackId: string
  title: string
  artist: string
  album: string
  cover?: string
  playing: boolean
  position: number
  duration: number
  volume: number
  muted: boolean
  liked: boolean
  playMode: number
  desktopLrc: boolean
  audioVisualization: boolean
  soundEffectActive: boolean
  lyrics: LyricLine[]
  activeLyricIndex: number
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'toggle-play'): void
  (e: 'prev'): void
  (e: 'next'): void
  (e: 'seek', sec: number): void
  (e: 'toggle-like'): void
  (e: 'cycle-mode'): void
  (e: 'toggle-mute'): void
  (e: 'set-volume', val: number): void
  (e: 'open-queue'): void
  (e: 'open-sound-effect'): void
  (e: 'toggle-desktop-lrc'): void
  (e: 'toggle-audio-visualization'): void
  (e: 'notify', msg: string): void
}>()

const activeTab = ref<'lyrics' | 'comments'>('lyrics')
const commentMode = ref<'hot' | 'latest'>('hot')
const comments = ref<CommentItem[]>([])
const hotCommentTotal = ref(0)
const latestCommentTotal = ref(0)
const commentPage = ref(1)
const commentMaxPage = ref(1)
const commentsLoading = ref(false)
const commentsLoadingMore = ref(false)
const commentsError = ref('')
const previewCommentImage = ref('')

function normalizeImgUrl(url: string | null | undefined): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (trimmed.startsWith('//')) return `https:${trimmed}`
  return trimmed
}

function onCommentImgError(e: Event) {
  const el = e.target as HTMLImageElement | null
  if (el) el.style.display = 'none'
}
const commentsBox = ref<HTMLElement | null>(null)
const commentsHasMore = computed(() => commentPage.value < commentMaxPage.value)
const settingsOpen = ref(false)
const lrcFontSize = ref(22)
const lrcFontWeight = computed(() => appSetting['playDetail.style.fontWeight'] ?? true)
function stripWordTags(text: string): string {
  return text.replace(/<\d+,\d+(?:,\d+)?>/g, '')
}

function toggleLrcFontWeight() {
  const next = !lrcFontWeight.value
  appSetting['playDetail.style.fontWeight'] = next
  updateSetting({ 'playDetail.style.fontWeight': next })
}

function onVolumeWheel(e: Event) {
  if (!(e instanceof WheelEvent) || e.deltaY === 0) return
  const current = props.muted ? 0 : Math.round(props.volume * 100)
  const step = e.deltaY < 0 ? 5 : -5
  const next = Math.min(100, Math.max(0, current + step))
  emit('set-volume', next / 100)
}
const lrcAlign = ref<'left' | 'center'>('left')
const lrcSelectMode = ref(false)
const dynamicBg = ref(true)
const lyricsBox = ref<HTMLElement | null>(null)
const pausedSeekIndex = ref<number | null>(null)
const displayLyricIndex = computed(() => (!props.playing && pausedSeekIndex.value !== null ? pausedSeekIndex.value : liveLyricStore.line))

const playerStatusText = computed(() => (livePlayerStatus.value ?? '').trim())
const isPlayerStatusError = computed(() => /出错|失败|错误|无效|不可用|不支持|无版权|超时|error|fail/i.test(playerStatusText.value))
const isPlayerStatusLoading = computed(() => Boolean(playerStatusText.value) && !isPlayerStatusError.value)
const totalLyricOffset = computed(() => liveLyricStore.offset + liveLyricStore.tempOffset)
const userLyricOffset = computed(() => liveLyricStore.tempOffset)
const formattedLyricOffset = computed(() => {
  const v = userLyricOffset.value
  if (v === 0) return '0 ms'
  return v > 0 ? `+${v} ms` : `${v} ms`
})

function adjustLyricOffset(deltaMs: number) {
  const next = Math.max(-30000, Math.min(30000, totalLyricOffset.value + deltaMs))
  setLyricOffset(next)
  window.app_event.lyricOffsetUpdate()
}

function resetLyricOffset() {
  setLyricOffset(liveLyricStore.offset)
  window.app_event.lyricOffsetUpdate()
  emit('notify', '已重置歌词偏移')
}

function onLyricLineClick(line: LyricLine, idx: number) {
  if (lrcSelectMode.value) return
  const targetSec = Math.max(0, (line.time - totalLyricOffset.value) / 1000)
  if (!props.playing) {
    pausedSeekIndex.value = idx
    preciseTimeMs.value = targetSec * 1000
    scrollLyricToIndex(idx, false)
  }
  emit('seek', targetSec)
}

const subtitle = computed(() => {
  if (props.artist && props.album) return `${props.artist} · ${props.album}`
  return props.artist || props.album || ''
})

const progressPct = computed(() => props.duration > 0 ? Math.min(100, Math.max(0, (props.position / props.duration) * 100)) : 0)

let lrcScrollRaf: number | null = null
let lrcSnapBackTimer: ReturnType<typeof setTimeout> | null = null
let lrcProgrammaticScrolling = false
let lrcDragStartY = 0
let lrcDragStartScrollTop = 0

const lrcScrubbing = ref(false)
const lrcScrubIndex = ref<number | null>(null)
const lrcDragging = ref(false)

function cancelLrcScroll() {
  if (lrcScrollRaf !== null) {
    cancelAnimationFrame(lrcScrollRaf)
    lrcScrollRaf = null
  }
  lrcProgrammaticScrolling = false
}

function clearSnapBackTimer() {
  if (lrcSnapBackTimer !== null) {
    clearTimeout(lrcSnapBackTimer)
    lrcSnapBackTimer = null
  }
}

function detectCenterLyricIndex(): number | null {
  const box = lyricsBox.value
  if (!box || !props.lyrics.length) return null
  const boxRect = box.getBoundingClientRect()
  const guideY = boxRect.top + box.clientHeight * 0.42
  const nodes = box.querySelectorAll('[data-lrc-idx]')
  let bestIdx = 0
  let bestDist = Infinity
  nodes.forEach((node) => {
    const el = node as HTMLElement
    const rect = el.getBoundingClientRect()
    const centerY = rect.top + rect.height * 0.5
    const dist = Math.abs(centerY - guideY)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = Number(el.dataset.lrcIdx ?? 0)
    }
  })
  return bestIdx
}

function scheduleSnapBack() {
  clearSnapBackTimer()
  lrcSnapBackTimer = setTimeout(() => {
    lrcScrubbing.value = false
    lrcScrubIndex.value = null
    lrcSnapBackTimer = null
    if (props.open && activeTab.value === 'lyrics' && displayLyricIndex.value >= 0) {
      scrollLyricToIndex(displayLyricIndex.value, false)
    }
  }, 2600)
}

function enterScrubMode() {
  if (!props.lyrics.length) return
  cancelLrcScroll()
  lrcScrubbing.value = true
  lrcScrubIndex.value = detectCenterLyricIndex()
  scheduleSnapBack()
}

function onLyricsUserScroll() {
  enterScrubMode()
}

function onLyricsContainerScroll() {
  if (lrcProgrammaticScrolling) return
  if (lrcScrubbing.value || lrcDragging.value) {
    lrcScrubIndex.value = detectCenterLyricIndex()
    if (!lrcDragging.value) scheduleSnapBack()
  }
}

function onLyricsMouseMove(e: MouseEvent) {
  if (!lrcDragging.value || !lyricsBox.value) return
  const dy = e.clientY - lrcDragStartY
  if (Math.abs(dy) > 3 && !lrcScrubbing.value) {
    lrcScrubbing.value = true
  }
  lyricsBox.value.scrollTop = lrcDragStartScrollTop - dy
  lrcScrubIndex.value = detectCenterLyricIndex()
}

function onLyricsMouseUp() {
  if (!lrcDragging.value) return
  lrcDragging.value = false
  window.removeEventListener('mousemove', onLyricsMouseMove)
  window.removeEventListener('mouseup', onLyricsMouseUp)
  if (lrcScrubbing.value) {
    lrcScrubIndex.value = detectCenterLyricIndex()
    scheduleSnapBack()
  }
}

function onLyricsMouseDown(e: MouseEvent) {
  if (lrcSelectMode.value || e.button !== 0 || !lyricsBox.value || !props.lyrics.length) return
  cancelLrcScroll()
  clearSnapBackTimer()
  lrcDragging.value = true
  lrcDragStartY = e.clientY
  lrcDragStartScrollTop = lyricsBox.value.scrollTop
  window.addEventListener('mousemove', onLyricsMouseMove)
  window.addEventListener('mouseup', onLyricsMouseUp)
}

function confirmLyricScrubSeek() {
  if (lrcScrubIndex.value === null) return
  const line = props.lyrics[lrcScrubIndex.value]
  if (!line) return
  const idx = lrcScrubIndex.value
  clearSnapBackTimer()
  lrcScrubbing.value = false
  lrcScrubIndex.value = null
  onLyricLineClick(line, idx)
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
}

function scrollLyricToIndex(idx: number, instant = false) {
  const box = lyricsBox.value
  if (!box || idx < 0) return
  const el = box.querySelector(`[data-lrc-idx="${idx}"]`)
  if (!(el instanceof HTMLElement)) return
  const maxScroll = Math.max(0, box.scrollHeight - box.clientHeight)
  const targetTop = Math.min(maxScroll, Math.max(0, el.offsetTop - box.clientHeight * 0.38))
  cancelLrcScroll()
  lrcProgrammaticScrolling = true
  if (instant) {
    box.scrollTop = targetTop
    lrcProgrammaticScrolling = false
    return
  }
  const startTop = box.scrollTop
  const delta = targetTop - startTop
  if (Math.abs(delta) < 1) {
    lrcProgrammaticScrolling = false
    return
  }
  const duration = 560
  const startTime = performance.now()
  const step = (now: number) => {
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / duration)
    box.scrollTop = startTop + delta * easeInOutQuad(progress)
    if (progress < 1) {
      lrcScrollRaf = requestAnimationFrame(step)
    } else {
      lrcScrollRaf = null
      lrcProgrammaticScrolling = false
    }
  }
  lrcScrollRaf = requestAnimationFrame(step)
}

watch(() => liveLyricStore.line, (idx) => {
  if (!props.open || activeTab.value !== 'lyrics' || idx < 0) return
  if (lrcScrubbing.value || lrcDragging.value) return
  scrollLyricToIndex(idx, false)
})

watch(() => [props.open, activeTab.value], ([isOpen, tab]) => {
  if (isOpen && tab === 'lyrics' && displayLyricIndex.value >= 0) {
    void nextTick(() => {
      scrollLyricToIndex(displayLyricIndex.value, true)
    })
  }
})

interface WordToken {
  text: string
  startMs: number
  durationMs: number
}

const isWordLyricEnabled = computed(() => Boolean(appSetting['player.isPlayLxlrc']))
const preciseTimeMs = ref(0)
let wordClockRaf: number | null = null

const parsedWordLines = computed<Array<{ time: number, words: WordToken[] }>>(() => {
  const raw = musicInfo.lxlrc
  if (!raw || !raw.includes('<')) return []
  const result: Array<{ time: number, words: WordToken[] }> = []
  const lineTagRe = /^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/
  const wordRe = /<(\d+),(\d+)>([^<]*)/g
  for (const row of raw.split(/\r?\n/)) {
    const m = lineTagRe.exec(row.trim())
    if (!m) continue
    const lineStartMs = Math.round((Number(m[1]) * 60 + Number(m[2])) * 1000)
    const body = m[3]
    const words: WordToken[] = []
    let wm: RegExpExecArray | null
    wordRe.lastIndex = 0
    while ((wm = wordRe.exec(body)) !== null) {
      const offset = Number(wm[1])
      const dur = Math.max(1, Number(wm[2]))
      const text = wm[3]
      if (text) {
        words.push({ text, startMs: lineStartMs + offset, durationMs: dur })
      }
    }
    if (words.length) result.push({ time: lineStartMs, words })
  }
  return result
})

const lineWordMap = computed<WordToken[][]>(() => {
  const list = parsedWordLines.value
  if (!list.length) return []
  return props.lyrics.map((line: LyricLine) => {
    let best: WordToken[] = []
    let bestDiff = 350
    for (const item of list) {
      const diff = Math.abs(item.time - line.time)
      if (diff < bestDiff) {
        bestDiff = diff
        best = item.words
        if (diff === 0) break
      }
    }
    return best
  })
})

function wordSweepStyle(w: WordToken, lineIdx: number): Record<string, string> {
  const activeIdx = displayLyricIndex.value
  if (lineIdx !== activeIdx) {
    return {}
  }
  const now = preciseTimeMs.value + totalLyricOffset.value
  let pct = 0
  if (now >= w.startMs + w.durationMs) pct = 100
  else if (now > w.startMs) pct = ((now - w.startMs) / w.durationMs) * 100
  return {
    backgroundImage: 'linear-gradient(90deg, #ffffff, #ffffff), linear-gradient(90deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4))',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
    backgroundSize: `${pct.toFixed(1)}% 100%, 100% 100%`,
    backgroundPosition: '0 0, 0 0',
  }
}

function stopWordClock() {
  if (wordClockRaf !== null) {
    cancelAnimationFrame(wordClockRaf)
    wordClockRaf = null
  }
}

function startWordClock() {
  stopWordClock()
  if (!props.open || activeTab.value !== 'lyrics' || !isWordLyricEnabled.value || !parsedWordLines.value.length) return
  const tick = () => {
    try {
      preciseTimeMs.value = getAudioCurrentTime() * 1000
    } catch {
      preciseTimeMs.value = props.position * 1000
    }
    if (props.open && activeTab.value === 'lyrics' && props.playing) {
      wordClockRaf = requestAnimationFrame(tick)
    } else {
      wordClockRaf = null
    }
  }
  wordClockRaf = requestAnimationFrame(tick)
}

watch(() => [props.open, props.playing, activeTab.value, props.trackId, isWordLyricEnabled.value, parsedWordLines.value.length], () => {
  startWordClock()
}, { immediate: true })

watch(() => props.position, (pos) => {
  if (!props.playing) {
    const ms = pos * 1000
    preciseTimeMs.value = ms
    if (props.lyrics.length) {
      let matched = 0
      for (let i = 0; i < props.lyrics.length; i++) {
        if (props.lyrics[i].time <= ms + 50) matched = i
        else break
      }
      if (pausedSeekIndex.value !== matched) {
        pausedSeekIndex.value = matched
        if (props.open && activeTab.value === 'lyrics') scrollLyricToIndex(matched, false)
      }
    }
  }
})

onBeforeUnmount(() => {
  cancelLrcScroll()
  clearSnapBackTimer()
  stopWordClock()
  window.removeEventListener('mousemove', onLyricsMouseMove)
  window.removeEventListener('mouseup', onLyricsMouseUp)
})

watch(() => props.playing, (isPlaying) => {
  if (isPlaying) pausedSeekIndex.value = null
})

watch(() => props.trackId, () => {
  pausedSeekIndex.value = null
  comments.value = []
  hotCommentTotal.value = 0
  latestCommentTotal.value = 0
  commentPage.value = 1
  commentMaxPage.value = 1
  if (props.open && activeTab.value === 'comments') {
    void loadComments(true)
  }
})

function onProgressClick(e: MouseEvent) {
  const target = e.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  emit('seek', props.duration * ratio)
}

async function loadComments(reset = true) {
  if (!props.track || props.track.source === 'local') {
    comments.value = []
    hotCommentTotal.value = 0
    latestCommentTotal.value = 0
    commentPage.value = 1
    commentMaxPage.value = 1
    commentsError.value = '本地歌曲不支持在线评论'
    return
  }
  const targetPage = reset ? 1 : commentPage.value + 1
  if (reset) {
    commentsLoading.value = true
    commentsError.value = ''
    commentPage.value = 1
    commentMaxPage.value = 1
    if (commentsBox.value) commentsBox.value.scrollTop = 0
  } else {
    if (commentsLoading.value || commentsLoadingMore.value || !commentsHasMore.value) return
    commentsLoadingMore.value = true
  }
  const reqTrackId = props.trackId
  const reqMode = commentMode.value
  try {
    const res = await props.backend.catalog.comments(props.track, reqMode, targetPage, 20)
    if (props.trackId !== reqTrackId || commentMode.value !== reqMode) return
    const nextList = res.comments ?? []
    const totalCount = res.total || (reset ? nextList.length : (reqMode === 'hot' ? hotCommentTotal.value : latestCommentTotal.value))
    if (reqMode === 'hot') hotCommentTotal.value = totalCount
    else latestCommentTotal.value = totalCount
    if (reset) {
      const otherMode: 'hot' | 'latest' = reqMode === 'hot' ? 'latest' : 'hot'
      const otherVal = otherMode === 'hot' ? hotCommentTotal.value : latestCommentTotal.value
      if (otherVal === 0 && props.track && props.track.source !== 'local') {
        void props.backend.catalog.comments(props.track, otherMode, 1, 20).then((otherRes: { total?: number, comments?: CommentItem[] }) => {
          if (props.trackId !== reqTrackId) return
          const otherTotal = otherRes.total ?? 0
          const cnt = otherTotal > 0 ? otherTotal : (otherRes.comments?.length ?? 0)
          if (otherMode === 'hot') hotCommentTotal.value = cnt
          else latestCommentTotal.value = cnt
        }).catch(() => {})
      }
    }
    const computedMax = Math.max(1, res.maxPage || Math.ceil((res.total || 0) / 20))
    if (reset) {
      comments.value = nextList
      commentPage.value = 1
      commentMaxPage.value = nextList.length ? computedMax : 1
    } else if (nextList.length) {
      const seen = new Set(comments.value.map((c: CommentItem) => (c.id == null ? '' : String(c.id))).filter(Boolean))
      const unique = nextList.filter((c: CommentItem) => c.id == null || !seen.has(String(c.id)))
      comments.value = [...comments.value, ...unique]
      commentPage.value = targetPage
      commentMaxPage.value = unique.length ? computedMax : targetPage
    } else {
      commentMaxPage.value = commentPage.value
    }
  } catch (err) {
    if (reset) {
      comments.value = []
      commentsError.value = err instanceof Error ? err.message : '评论加载失败'
    } else {
      emit('notify', err instanceof Error ? err.message : '加载更多评论失败')
    }
  } finally {
    if (reset) commentsLoading.value = false
    else commentsLoadingMore.value = false
  }
}

function loadMoreComments() {
  void loadComments(false)
}

function onCommentsScroll(e: Event) {
  const el = e.currentTarget as HTMLElement | null
  if (!el || commentsLoading.value || commentsLoadingMore.value || !commentsHasMore.value) return
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 120) {
    void loadComments(false)
  }
}

function openCommentsTab() {
  activeTab.value = 'comments'
  void loadComments(true)
}

function switchCommentMode(mode: 'hot' | 'latest') {
  commentMode.value = mode
  void loadComments(true)
}

function copyAllLyrics() {
  if (!props.lyrics.length) {
    emit('notify', '当前暂无歌词可复制')
    return
  }
  copyText(props.lyrics.map((l: LyricLine) => l.text).join('\n'))
  settingsOpen.value = false
  emit('notify', '已复制完整歌词')
}
</script>
