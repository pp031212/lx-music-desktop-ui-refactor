<template>
  <div class="h-screen w-screen flex flex-col overflow-hidden" style="background: var(--bg-canvas); color: var(--text-primary);">
    <!-- Main Shell -->
    <div class="flex flex-1 min-h-0 overflow-hidden">
      <!-- LEFT SIDEBAR -->
      <aside
        class="w-[224px] flex-shrink-0 flex flex-col border-r z-20 drag-region"
        style="background: var(--bg-sidebar); border-color: var(--border-subtle);"
      >
        <div class="h-16 px-4 flex items-center justify-between gap-2 flex-shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 104 104"
              class="w-7 h-7 flex-shrink-0"
              fill="none"
              role="img"
              aria-label="LX Music UR"
            >
              <path fill="var(--accent-bright)" d="M45 4h9v1h-9ZM45 5h9v1h-9ZM44 6h17v1h-17ZM42 7h19v1h-19ZM42 8h19v1h-19ZM42 9h25v1h-25ZM42 10h25v1h-25ZM42 11h31v1h-31ZM42 12h31v1h-31ZM42 13h31v1h-31ZM42 14h38v1h-38ZM42 15h38v1h-38ZM42 16h42v1h-42ZM42 17h42v1h-42ZM42 18h42v1h-42ZM42 19h45v1h-45ZM42 20h45v1h-45ZM42 21h48v1h-48ZM42 22h48v1h-48ZM42 23h48v1h-48ZM42 24h51v1h-51ZM42 25h51v1h-51ZM42 26h51v1h-51ZM42 27h51v1h-51ZM42 28h13v1h-13ZM69 28h24v1h-24ZM42 29h13v1h-13ZM69 29h24v1h-24ZM42 30h13v1h-13ZM69 30h26v1h-26ZM42 31h13v1h-13ZM73 31h22v1h-22ZM42 32h13v1h-13ZM73 32h22v1h-22ZM42 33h13v1h-13ZM77 33h18v1h-18ZM42 34h13v1h-13ZM77 34h18v1h-18ZM42 35h13v1h-13ZM77 35h18v1h-18ZM42 36h13v1h-13ZM80 36h15v1h-15ZM42 37h13v1h-13ZM80 37h15v1h-15ZM42 38h13v1h-13ZM80 38h15v1h-15ZM42 39h13v1h-13ZM83 39h12v1h-12ZM42 40h13v1h-13ZM83 40h12v1h-12ZM42 41h13v1h-13ZM83 41h10v1h-10ZM42 42h13v1h-13ZM83 42h10v1h-10ZM42 43h13v1h-13ZM83 43h10v1h-10ZM42 44h13v1h-13ZM83 44h10v1h-10ZM42 45h10v1h-10ZM53 45h1v1h-1ZM83 45h10v1h-10ZM42 46h10v1h-10ZM83 46h8v1h-8ZM42 47h10v1h-10ZM83 47h8v1h-8ZM42 48h8v1h-8ZM51 48h1v1h-1ZM83 48h8v1h-8ZM42 49h7v1h-7ZM83 49h7v1h-7ZM42 50h7v1h-7ZM83 50h5v1h-5ZM27 51h11v1h-11ZM42 51h7v1h-7ZM83 51h5v1h-5ZM27 52h11v1h-11ZM42 52h7v1h-7ZM80 52h8v1h-8ZM27 53h12v1h-12ZM42 53h7v1h-7ZM80 53h5v1h-5ZM21 54h28v1h-28ZM80 54h5v1h-5ZM21 55h28v1h-28ZM80 55h5v1h-5ZM18 56h31v1h-31ZM80 56h3v1h-3ZM18 57h31v1h-31ZM80 57h3v1h-3ZM16 58h33v1h-33ZM80 58h3v1h-3ZM16 59h33v1h-33ZM16 60h33v1h-33ZM13 61h36v1h-36ZM13 62h36v1h-36ZM13 63h36v1h-36ZM13 64h36v1h-36ZM12 65h37v1h-37ZM11 66h38v1h-38ZM11 67h31v1h-31ZM11 68h30v1h-30ZM11 69h28v1h-28ZM11 70h28v1h-28ZM8 71h31v1h-31ZM8 72h28v1h-28ZM8 73h28v1h-28ZM8 74h28v1h-28ZM8 75h28v1h-28ZM9 76h27v1h-27ZM8 77h28v1h-28ZM8 78h28v1h-28ZM9 79h27v1h-27ZM9 80h29v1h-29ZM9 81h30v1h-30ZM11 82h28v1h-28ZM11 83h30v1h-30ZM11 84h30v1h-30ZM11 85h30v1h-30ZM11 86h33v1h-33ZM13 87h31v1h-31ZM13 88h31v1h-31ZM13 89h34v1h-34ZM14 90h33v1h-33ZM16 91h31v1h-31ZM16 92h31v1h-31ZM19 93h25v1h-25ZM19 94h25v1h-25ZM19 95h23v1h-23ZM23 96h18v1h-18ZM23 97h18v1h-18ZM27 98h11v1h-11ZM27 99h11v1h-11Z" />
              <path fill="var(--accent)" d="M56 50h16v1h-16ZM56 51h16v1h-16ZM54 52h20v1h-20ZM54 53h20v1h-20ZM54 54h20v1h-20ZM54 55h20v1h-20ZM54 56h20v1h-20ZM54 57h20v1h-20ZM54 58h20v1h-20ZM54 59h20v1h-20ZM54 60h20v1h-20ZM54 61h20v1h-20ZM54 62h20v1h-20ZM54 63h20v1h-20ZM54 64h20v1h-20ZM54 65h20v1h-20ZM54 66h20v1h-20ZM54 67h20v1h-20ZM54 68h20v1h-20ZM54 69h20v1h-20ZM54 70h20v1h-20ZM54 71h20v1h-20ZM44 72h40v1h-40ZM44 73h40v1h-40ZM44 74h40v1h-40ZM42 75h44v1h-44ZM42 76h44v1h-44ZM42 77h44v1h-44ZM42 78h42v1h-42ZM44 79h40v1h-40ZM44 80h40v1h-40ZM47 81h34v1h-34ZM47 82h34v1h-34ZM47 83h34v1h-34ZM50 84h28v1h-28ZM50 85h28v1h-28ZM53 86h22v1h-22ZM53 87h22v1h-22ZM53 88h22v1h-22ZM56 89h16v1h-16ZM55 90h17v1h-17ZM56 91h16v1h-16ZM59 92h10v1h-10ZM59 93h10v1h-10ZM59 94h10v1h-10ZM61 95h5v1h-5ZM61 96h5v1h-5Z" />
            </svg>
            <div class="truncate">
              <div class="text-sm font-bold tracking-tight leading-tight">LX Music UR</div>
              <div class="text-[11px] leading-tight mt-0.5" style="color: var(--text-muted);">v2.12.6-fixed</div>
            </div>
          </div>
          <button
            type="button"
            title="检查更新"
            :disabled="checkingUpdate"
            class="no-drag w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer flex-shrink-0 disabled:opacity-50"
            style="color: var(--text-secondary);"
            @click="checkForAppUpdate"
          >
            <RefreshCw class="w-4 h-4" :class="checkingUpdate ? 'animate-spin' : ''" />
          </button>
        </div>

        <nav class="no-drag px-2.5 py-2 flex-shrink-0" aria-label="主导航">
          <div class="relative space-y-1">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute left-0 right-0 top-0 h-10 rounded-xl"
              :style="{
                background: 'var(--accent-soft)',
                opacity: activeMainNavIndex >= 0 ? 1 : 0,
                transform: `translateY(${Math.max(0, activeMainNavIndex) * 44}px)`,
                transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
              }"
            >
              <span
                class="absolute left-0 top-2.5 bottom-2.5 w-[3px] rounded-full"
                style="background: var(--accent);"
              />
            </div>
            <button
              v-for="item in navItems"
              :key="item.id"
              type="button"
              class="relative z-10 w-full h-10 flex items-center justify-between gap-3 px-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer active:scale-[0.98]"
              :class="sidebarActiveNav !== item.id ? 'hover:bg-black/[0.035] dark:hover:bg-white/[0.04]' : ''"
              :style="sidebarActiveNav === item.id
                ? 'color: var(--accent); font-weight: 600;'
                : 'color: var(--text-secondary); font-weight: 500;'"
              @click="switchView(item.id)"
            >
            <span class="flex items-center gap-3 min-w-0">
              <component :is="item.icon" class="w-4 h-4 flex-shrink-0" />
              <span class="truncate">{{ item.label }}</span>
            </span>
            <span
              v-if="item.id === 'download' && activeDownloadCount > 0"
              class="text-[11px] leading-none font-semibold px-1.5 py-1 rounded-full tabular-nums"
              style="background: var(--accent-soft); color: var(--accent);"
            >
              {{ activeDownloadCount }}
            </span>
            </button>
          </div>
        </nav>

        <div class="mx-4 my-2 border-t" style="border-color: var(--border-subtle);" />

        <!-- Direct My Playlists (试听列表 -> 我喜欢的音乐 -> Custom Playlists) -->
        <div class="no-drag flex-1 overflow-y-auto no-scrollbar px-2.5 pb-3">
          <div class="flex items-center justify-between px-3 py-1.5">
            <span class="text-xs font-semibold tracking-wider uppercase" style="color: var(--text-muted);">我的歌单</span>
            <button
              type="button"
              title="新建歌单"
              class="w-6 h-6 rounded-md flex items-center justify-center transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              style="color: var(--text-secondary);"
              @click="createPlaylistModalOpen = true"
            >
              <Plus class="w-3.5 h-3.5" />
            </button>
          </div>
          <div class="space-y-0.5 mt-1">
            <button
              v-for="pl in playlists"
              :key="pl.id"
              type="button"
              class="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs sm:text-sm transition-all hover:bg-black/5 dark:hover:bg-white/5"
              :style="currentView === 'playlist' && activePlaylistId === pl.id
                ? 'background: var(--accent-soft); color: var(--accent); font-weight: 600;'
                : 'background: transparent; color: var(--text-secondary); font-weight: 500;'"
              @click="openPlaylist(pl.id)"
            >
              <span class="flex items-center gap-2.5 min-w-0">
                <ListVideo v-if="pl.id === backend.library.defaultId" class="w-4 h-4 flex-shrink-0" />
                <Heart v-else-if="pl.id === backend.library.favoritesId" class="w-4 h-4 flex-shrink-0" />
                <ListMusic v-else class="w-4 h-4 flex-shrink-0" />
                <span class="truncate">{{ pl.name }}</span>
              </span>
              <span v-if="playlistCounts[pl.id] != null" class="text-[11px] opacity-65 flex-shrink-0 tabular-nums">
                {{ playlistCounts[pl.id] }}
              </span>
            </button>
          </div>
        </div>
      </aside>

      <!-- RIGHT MAIN COLUMN -->
      <div class="flex-1 flex flex-col min-w-0 min-h-0">
        <!-- TOP TOOLBAR -->
        <header
          class="relative z-30 h-16 px-5 sm:px-6 flex items-center justify-between gap-4 border-b flex-shrink-0 drag-region ur-glass-bar"
          style="border-color: var(--border-subtle);"
        >
          <div class="no-drag flex items-center gap-2.5 flex-1 max-w-xl">
            <SourceDropdown
              :model-value="searchSource"
              :sources="searchType === 'music' ? trackSearchSources : playlistSearchSources"
              size="lg"
              icon-only
              @update:model-value="onSearchSourceChange"
            />
            <div ref="searchBoxRef" class="relative flex-1">
              <Search class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style="color: var(--text-muted);" />
              <input
                ref="searchInputRef"
                v-model="searchQuery"
                type="text"
                placeholder="搜索歌曲、歌手或专辑... (回车搜索)"
                class="w-full h-10 pl-10 pr-10 rounded-full text-sm transition-all border outline-none"
                style="background: var(--bg-elevated); border-color: transparent; color: var(--text-primary);"
                @input="onSearchInput"
                @focus="onSearchFocus"
                @blur="onSearchBlur"
                @keydown.down.prevent="moveTipSelection(1)"
                @keydown.up.prevent="moveTipSelection(-1)"
                @keydown.enter.prevent="onSearchEnter"
                @keydown.esc="tipListOpen = false"
              >
              <button
                v-if="searchQuery"
                type="button"
                title="清空搜索"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center hover:bg-black/10 cursor-pointer"
                style="color: var(--text-muted);"
                @click="clearSearch"
              >
                <X class="w-3.5 h-3.5" />
              </button>

              <!-- Search Input Autocomplete Dropdown -->
              <div
                v-if="tipListOpen && tipSuggestions.length"
                class="absolute left-0 right-0 mt-2 rounded-2xl border p-1.5 z-40 max-h-80 overflow-y-auto"
                style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-float);"
              >
                <button
                  v-for="(word, idx) in tipSuggestions"
                  :key="String(idx)"
                  type="button"
                  class="w-full px-3 py-2 rounded-xl text-left text-xs sm:text-sm flex items-center gap-2.5 cursor-pointer transition-colors"
                  :style="Number(idx) === tipActiveIndex
                    ? 'background: var(--accent-soft); color: var(--accent);'
                    : 'background: transparent; color: var(--text-primary);'"
                  @mouseenter="tipActiveIndex = Number(idx)"
                  @mousedown.prevent="selectSearchSuggestion(word)"
                >
                  <Search class="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                  <span class="truncate">{{ word }}</span>
                </button>
              </div>
            </div>
          </div>

          <div class="no-drag flex items-center gap-2 flex-shrink-0">
            <div
              class="h-9 rounded-full border flex items-center overflow-hidden flex-shrink-0"
              style="background: var(--bg-elevated); border-color: var(--border-subtle);"
            >
              <button
                type="button"
                title="上一个音源"
                :disabled="userSources.length <= 1"
                class="w-7 h-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default"
                style="color: var(--text-secondary);"
                @click="cycleUserSource(-1)"
              >
                <ChevronLeft class="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                :title="activeSourceName === '无' ? '点击管理自定义音源' : `当前音源：${activeSourceName}（点击管理）`"
                class="h-full px-2 flex items-center gap-1.5 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer min-w-0"
                style="color: var(--text-primary);"
                @click="openSourceModal"
              >
                <PlugZap class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--accent);" />
                <span class="text-xs font-medium truncate max-w-[104px] sm:max-w-[136px]">{{ activeSourceName }}</span>
              </button>
              <button
                type="button"
                title="下一个音源"
                :disabled="userSources.length <= 1"
                class="w-7 h-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-default"
                style="color: var(--text-secondary);"
                @click="cycleUserSource(1)"
              >
                <ChevronRight class="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              class="w-9 h-9 rounded-full flex items-center justify-center border transition-all hover:opacity-80"
              style="background: var(--bg-elevated); color: var(--text-secondary); border-color: var(--border-subtle);"
              title="切换深色/浅色主题"
              @click="toggleDarkMode"
            >
              <Sun v-if="darkMode" class="w-4 h-4" />
              <Moon v-else class="w-4 h-4" />
            </button>

            <div class="no-drag flex items-center gap-1 ml-1">
              <button
                type="button"
                title="最小化"
                class="no-drag w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                style="color: var(--text-secondary); -webkit-app-region: no-drag;"
                @click.stop="backend.desktop.minimize()"
              >
                <Minus class="w-4 h-4" />
              </button>
              <button
                type="button"
                title="关闭窗口"
                class="no-drag w-8 h-8 rounded-full flex items-center justify-center hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                style="color: var(--text-secondary); -webkit-app-region: no-drag;"
                @click.stop="backend.desktop.close()"
              >
                <X class="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <!-- MAIN VIEWPORT -->
        <main class="flex-1 overflow-y-auto px-4 sm:px-6 pt-3 pb-6">
          <Transition name="ur-view" mode="out-in">
          <!-- 1. SEARCH VIEW -->
          <div v-if="currentView === 'search'" key="view-search" class="max-w-5xl mx-auto space-y-2.5">
            <!-- Pre-search Discovery: Search History + Hot Search -->
            <template v-if="!hasSearched">
              <section v-if="searchHistoryList.length" class="space-y-3">
                <div class="flex items-center justify-between">
                  <h2 class="text-sm font-semibold" style="color: var(--text-primary);">搜索历史</h2>
                  <button
                    type="button"
                    class="text-xs px-2 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    style="color: var(--text-muted);"
                    @click="clearAllSearchHistory"
                  >
                    清空
                  </button>
                </div>
                <div class="flex flex-wrap gap-2">
                  <div
                    v-for="(word, idx) in searchHistoryList"
                    :key="String(idx)"
                    class="group inline-flex items-center rounded-full border text-xs transition-colors"
                    style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
                  >
                    <button
                      type="button"
                      class="pl-3.5 pr-2 py-1.5 cursor-pointer hover:opacity-80"
                      @click="triggerQuickSearch(word)"
                    >
                      {{ word }}
                    </button>
                    <button
                      type="button"
                      title="删除此条记录"
                      class="pr-2.5 pl-0.5 py-1.5 opacity-45 group-hover:opacity-100 hover:text-rose-500 cursor-pointer"
                      @click.stop="removeSingleSearchHistory(Number(idx))"
                    >
                      <X class="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </section>

              <section class="space-y-3">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <h2 class="text-sm font-semibold" style="color: var(--text-primary);">热门搜索</h2>
                    <span class="text-xs" style="color: var(--text-muted);">{{ getSourceMeta(searchSource).name }}</span>
                  </div>
                </div>
                <div v-if="hotSearchLoading" class="py-8 text-xs" style="color: var(--text-muted);">
                  正在加载热门搜索…
                </div>
                <div v-else-if="hotSearchWords.length" class="flex flex-wrap gap-2">
                  <button
                    v-for="(word, idx) in hotSearchWords"
                    :key="String(idx)"
                    type="button"
                    class="px-3.5 py-1.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:opacity-85"
                    style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="triggerQuickSearch(word)"
                  >
                    <span
                      v-if="Number(idx) < 3"
                      class="text-[11px] font-bold tabular-nums"
                      style="color: var(--accent);"
                    >
                      {{ Number(idx) + 1 }}
                    </span>
                    <span>{{ word }}</span>
                  </button>
                </div>
                <div v-else class="py-8 text-xs" style="color: var(--text-muted);">
                  暂无热门搜索，直接在顶部搜索框输入关键词回车即可开始搜索。
                </div>
              </section>
            </template>

            <template v-else>
            <div
              class="flex items-center gap-6 border-b"
              style="border-color: var(--border-subtle);"
            >
              <button
                type="button"
                class="relative pb-1.5 text-[13px] transition-colors cursor-pointer"
                :class="searchType === 'music' ? 'font-semibold' : 'font-medium hover:opacity-80'"
                :style="searchType === 'music' ? 'color: var(--text-primary);' : 'color: var(--text-muted);'"
                @click="switchSearchType('music')"
              >
                单曲
                <span
                  v-if="searchType === 'music'"
                  class="absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                  style="background: var(--accent);"
                />
              </button>
              <button
                type="button"
                class="relative pb-1.5 text-[13px] transition-colors cursor-pointer"
                :class="searchType === 'songlist' ? 'font-semibold' : 'font-medium hover:opacity-80'"
                :style="searchType === 'songlist' ? 'color: var(--text-primary);' : 'color: var(--text-muted);'"
                @click="switchSearchType('songlist')"
              >
                歌单
                <span
                  v-if="searchType === 'songlist'"
                  class="absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                  style="background: var(--accent);"
                />
              </button>
            </div>

            <div v-if="searchLoading" class="py-16 text-center text-sm" style="color: var(--text-muted);">正在搜索…</div>
            <template v-else-if="searchType === 'music'">
              <div
                v-if="batchSelectMode && searchTracks.length"
                class="fixed bottom-[90px] left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)] rounded-full border px-4 py-2 flex flex-wrap items-center justify-between gap-3 backdrop-blur-xl"
                style="background: color-mix(in srgb, var(--bg-card) 92%, transparent); border-color: var(--accent-border); box-shadow: var(--shadow-float);"
              >
                <div class="flex items-center gap-2.5 text-xs">
                  <button
                    type="button"
                    class="px-3 py-1 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                    style="border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="toggleSelectAllSearchTracks"
                  >
                    {{ selectedSongIds.length === searchTracks.length && searchTracks.length ? '取消全选' : '全选' }}
                  </button>
                  <span style="color: var(--text-secondary);">已选 {{ selectedSongIds.length }} 首</span>
                </div>
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    :disabled="!selectedSongIds.length"
                    class="h-8 px-3 rounded-full border font-medium flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                    style="border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="batchFavoriteFromSearch"
                  >
                    <Heart class="w-3.5 h-3.5" />
                    <span>收藏</span>
                  </button>
                  <button
                    type="button"
                    :disabled="!selectedSongIds.length"
                    class="h-8 px-3 rounded-full border font-medium flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                    style="border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="openSearchBatchAddToPlaylistModal"
                  >
                    <ListPlus class="w-3.5 h-3.5" />
                    <span>加入歌单</span>
                  </button>
                  <button
                    type="button"
                    :disabled="!selectedSongIds.length"
                    class="h-8 px-3 rounded-full border font-medium flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                    style="border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="batchPlayLaterFromSearch"
                  >
                    <ListVideo class="w-3.5 h-3.5" />
                    <span>稍后播放</span>
                  </button>
                  <button
                    type="button"
                    :disabled="!selectedSongIds.length"
                    class="h-8 px-3 rounded-full font-semibold text-white flex items-center gap-1.5 cursor-pointer hover:opacity-90 disabled:opacity-40"
                    style="background: var(--accent);"
                    @click="openSearchBatchDownloadModal"
                  >
                    <Download class="w-3.5 h-3.5" />
                    <span>下载</span>
                  </button>
                  <button
                    type="button"
                    class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                    style="border-color: var(--border-subtle); color: var(--text-secondary);"
                    @click="cancelBatchSelect"
                  >
                    取消
                  </button>
                </div>
              </div>
              <SongTable
                :songs="searchTracks"
                :current-song-id="currentTrackId"
                :is-playing="playerState.playing"
                :favorite-ids="favoriteIds"
                :show-source="searchSource === 'all'"
                :batch-mode="batchSelectMode"
                :long-press-batch="true"
                :selected-ids="selectedSongIds"
                :empty-text="searchQuery ? '没有找到匹配的歌曲' : '在顶部输入关键词并回车开始搜索'"
                empty-hint="支持按歌名、歌手、专辑聚合搜索"
                @play="playSearchTrack"
                @toggle-like="toggleFavoriteTrack"
                @download="downloadTrack"
                @add-to-playlist="openAddToPlaylistModal"
                @play-later="playTrackLater"
                @notify="showToast"
                @toggle-select="toggleBatchId"
                @enter-batch="enterSearchBatchMode"
                @set-selected-ids="setSearchSelectedIds"
                @select-all="selectAllSearchTracks"
                @exit-batch="cancelBatchSelect"
              />
              <PaginationBar
                v-if="searchTracks.length"
                :page="searchPage"
                :total="searchTotal"
                :limit="searchLimit"
                :window-size="5"
                @change="handleSearchPageChange"
              />
            </template>

            <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                v-for="pl in searchPlaylists"
                :key="pl.id"
                class="group rounded-2xl border overflow-hidden cursor-pointer transition-shadow duration-200 hover:shadow-md flex flex-col"
                style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
                @click="openRemotePlaylist(pl)"
              >
                <div class="aspect-square relative overflow-hidden flex-shrink-0" :style="{ background: getCoverGradient(pl.id) }">
                  <img v-if="pl.img" :src="pl.img" alt="" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                </div>
                <div class="p-3.5 flex-1 flex flex-col">
                  <div class="font-semibold text-sm line-clamp-2 leading-snug">{{ pl.name }}</div>
                  <div v-if="pl.author || pl.time" class="mt-1.5 flex items-center justify-between gap-2 text-[11px]" style="color: var(--text-secondary);">
                    <span class="truncate">{{ pl.author || '' }}</span>
                    <span v-if="pl.time" class="tabular-nums flex-shrink-0" style="color: var(--text-muted);">{{ pl.time }}</span>
                  </div>
                  <div class="mt-auto pt-2.5 flex items-center gap-3 text-[11px] tabular-nums" style="color: var(--text-muted);">
                    <span v-if="pl.total" class="inline-flex items-center gap-1">
                      <Music class="w-3 h-3 flex-shrink-0" />
                      <span>{{ formatPureCount(pl.total) }}</span>
                    </span>
                    <span v-if="pl.play_count" class="inline-flex items-center gap-1">
                      <Headphones class="w-3 h-3 flex-shrink-0" />
                      <span>{{ pl.play_count }}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <PaginationBar
              v-if="searchType === 'songlist' && searchPlaylists.length"
              :page="searchPage"
              :total="searchTotal"
              :limit="searchLimit"
              :window-size="5"
              @change="handleSearchPageChange"
            />
            </template>
          </div>

          <!-- 2. FEATURED SONGLIST VIEW -->
          <div v-else-if="currentView === 'songlist'" class="max-w-5xl mx-auto space-y-3">
            <template v-if="remotePlaylistDetail">
              <div
                class="rounded-2xl border p-5 flex flex-wrap items-center justify-between gap-4"
                style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
              >
                <div class="flex items-start gap-4 min-w-0 flex-1">
                  <button
                    type="button"
                    class="w-9 h-9 mt-1 rounded-full border flex items-center justify-center flex-shrink-0 cursor-pointer"
                    style="background: var(--bg-elevated); border-color: var(--border-subtle);"
                    @click="closeRemotePlaylistDetail"
                  >
                    <ChevronLeft class="w-4 h-4" />
                  </button>
                  <img v-if="remotePlaylistDetail.img" :src="remotePlaylistDetail.img" alt="" class="w-16 h-16 rounded-xl object-cover flex-shrink-0 shadow-sm">
                  <div class="min-w-0 flex-1">
                    <h1 class="text-base sm:text-lg font-bold truncate">{{ remotePlaylistDetail.name }}</h1>
                    <p class="text-xs mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5" style="color: var(--text-secondary);">
                      <span>共 {{ remotePlaylistTotal || remotePlaylistTracks.length }} 首歌曲</span>
                      <span v-if="remotePlaylistAuthor">· {{ remotePlaylistAuthor }}</span>
                      <span v-if="remotePlaylistPlayCount">· {{ remotePlaylistPlayCount }} 播放</span>
                    </p>
                    <div v-if="remotePlaylistDesc" class="mt-2">
                      <p
                        class="text-xs leading-relaxed whitespace-pre-line"
                        :class="remotePlaylistDescExpanded ? '' : 'line-clamp-2'"
                        style="color: var(--text-secondary);"
                      >
                        {{ remotePlaylistDesc }}
                      </p>
                      <button
                        v-if="remotePlaylistDesc.length > 70"
                        type="button"
                        class="mt-1 text-[11px] font-medium cursor-pointer hover:underline"
                        style="color: var(--accent);"
                        @click="remotePlaylistDescExpanded = !remotePlaylistDescExpanded"
                      >
                        {{ remotePlaylistDescExpanded ? '收起简介' : '展开全部简介' }}
                      </button>
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0 self-start mt-1">
                  <button
                    type="button"
                    :disabled="collectingRemotePlaylist || !remotePlaylistTracks.length"
                    class="h-9 px-3.5 rounded-full text-xs font-medium border flex items-center gap-1.5 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-50"
                    style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
                    @click="collectRemotePlaylistToMyLists"
                  >
                    <ListPlus class="w-3.5 h-3.5" />
                    <span>{{ collectingRemotePlaylist ? '加入中…' : '加入我的歌单' }}</span>
                  </button>
                  <button
                    type="button"
                    class="h-9 px-4 rounded-full text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm hover:opacity-90 cursor-pointer"
                    style="background: var(--accent);"
                    @click="playRemotePlaylist"
                  >
                    <Play class="w-3.5 h-3.5 fill-current" />
                    <span>播放全部</span>
                  </button>
                </div>
              </div>
              <SongTable
                :songs="remotePlaylistTracks"
                :current-song-id="currentTrackId"
                :is-playing="playerState.playing"
                :favorite-ids="favoriteIds"
                @play="playSingleTrack"
                @toggle-like="toggleFavoriteTrack"
                @download="downloadTrack"
                @add-to-playlist="openAddToPlaylistModal"
                @play-later="playTrackLater"
                @notify="showToast"
              />
              <PaginationBar
                v-if="remotePlaylistTracks.length"
                :page="remotePlaylistPage"
                :total="remotePlaylistTotal"
                :limit="remotePlaylistLimit"
                :window-size="5"
                @change="handleRemotePlaylistPageChange"
              />
            </template>

            <template v-else>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-2.5">
                  <SourceDropdown
                    :model-value="featuredSource"
                    :sources="onlineOnlySources"
                    @update:model-value="onFeaturedSourceChange"
                  />

                  <!-- Category / Tag Selector Dropdown -->
                  <div ref="tagDropRef" class="relative inline-block">
                    <button
                      type="button"
                      class="h-8 px-3 rounded-full text-xs font-medium flex items-center gap-1.5 border cursor-pointer transition-all hover:opacity-90"
                      :style="featuredTagId
                        ? 'background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent); box-shadow: var(--shadow-card);'
                        : 'background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary); box-shadow: var(--shadow-card);'"
                      @click.stop="tagDropOpen = !tagDropOpen"
                    >
                      <Tag class="w-3 h-3 flex-shrink-0" />
                      <span class="max-w-[140px] truncate">{{ featuredTagName }}</span>
                      <span class="text-xs opacity-70" aria-hidden="true">▾</span>
                    </button>

                    <div
                      v-if="tagDropOpen"
                      class="absolute left-0 mt-2 w-[360px] sm:w-[440px] max-h-[380px] overflow-y-auto rounded-2xl border p-3.5 z-30 space-y-3"
                      style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-float);"
                      @click.stop
                    >
                      <div class="flex items-center justify-between">
                        <button
                          type="button"
                          class="px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-colors"
                          :style="!featuredTagId
                            ? 'background: var(--accent); border-color: var(--accent); color: #ffffff;'
                            : 'background: var(--bg-elevated); border-color: transparent; color: var(--text-primary);'"
                          @click="selectFeaturedTag('', '全部分类')"
                        >
                          全部分类
                        </button>
                        <span v-if="featuredTagsLoading" class="text-[11px]" style="color: var(--text-muted);">加载分类中…</span>
                      </div>

                      <div v-if="featuredHotTags.length" class="space-y-1.5">
                        <div class="text-[11px] font-semibold tracking-wide" style="color: var(--text-muted);">热门分类</div>
                        <div class="flex flex-wrap gap-1.5">
                          <button
                            v-for="tag in featuredHotTags"
                            :key="`hot_${tag.id}`"
                            type="button"
                            class="px-2.5 py-1 rounded-full text-xs transition-colors cursor-pointer"
                            :style="featuredTagId === tag.id
                              ? 'background: var(--accent-soft); color: var(--accent); font-weight: 600;'
                              : 'background: var(--bg-elevated); color: var(--text-secondary);'"
                            @click="selectFeaturedTag(tag.id, tag.name)"
                          >
                            {{ tag.name }}
                          </button>
                        </div>
                      </div>

                      <div
                        v-for="group in featuredTagGroups"
                        :key="group.name"
                        class="space-y-1.5 pt-2 border-t"
                        style="border-color: var(--border-subtle);"
                      >
                        <div class="text-[11px] font-semibold tracking-wide" style="color: var(--text-muted);">{{ group.name }}</div>
                        <div class="flex flex-wrap gap-1.5">
                          <button
                            v-for="tag in group.list"
                            :key="`${group.name}_${tag.id}`"
                            type="button"
                            class="px-2.5 py-1 rounded-full text-xs transition-colors cursor-pointer"
                            :style="featuredTagId === tag.id
                              ? 'background: var(--accent-soft); color: var(--accent); font-weight: 600;'
                              : 'background: var(--bg-elevated); color: var(--text-secondary);'"
                            @click="selectFeaturedTag(tag.id, tag.name)"
                          >
                            {{ tag.name }}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    class="h-8 px-3 rounded-full text-xs font-medium flex items-center gap-1.5 border cursor-pointer transition-all hover:opacity-90"
                    style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary); box-shadow: var(--shadow-card);"
                    @click="openPlaylistLinkModal"
                  >
                    <Link2 class="w-3.5 h-3.5 flex-shrink-0" style="color: var(--accent);" />
                    <span>打开歌单链接</span>
                  </button>
                </div>
                <div v-if="featuredSorts.length" class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
                  <button
                    v-for="s in featuredSorts"
                    :key="s.id"
                    type="button"
                    class="px-3 py-1 rounded-full font-medium transition-all"
                    :style="featuredSortId === s.id
                      ? 'background: var(--bg-card); color: var(--text-primary); box-shadow: var(--shadow-card);'
                      : 'color: var(--text-secondary);'"
                    @click="selectFeaturedSort(s.id)"
                  >
                    {{ s.name }}
                  </button>
                </div>
              </div>

              <div v-if="featuredLoading" class="py-16 text-center text-sm" style="color: var(--text-muted);">加载歌单中…</div>
              <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div
                  v-for="card in featuredLists"
                  :key="card.id"
                  class="group rounded-2xl border overflow-hidden cursor-pointer transition-shadow duration-200 hover:shadow-md flex flex-col"
                  style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
                  @click="openRemotePlaylist(card)"
                >
                  <div class="aspect-square relative overflow-hidden flex-shrink-0" :style="{ background: getCoverGradient(card.id) }">
                    <img v-if="card.img" :src="card.img" alt="" loading="lazy" class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                  </div>
                  <div class="p-3.5 flex-1 flex flex-col">
                    <div class="font-semibold text-sm line-clamp-2 leading-snug">{{ card.name }}</div>
                    <div v-if="card.author || card.time" class="mt-1.5 flex items-center justify-between gap-2 text-[11px]" style="color: var(--text-secondary);">
                      <span class="truncate">{{ card.author || '' }}</span>
                      <span v-if="card.time" class="tabular-nums flex-shrink-0" style="color: var(--text-muted);">{{ card.time }}</span>
                    </div>
                    <div class="mt-auto pt-2.5 flex items-center gap-3 text-[11px] tabular-nums" style="color: var(--text-muted);">
                      <span v-if="card.total" class="inline-flex items-center gap-1">
                        <Music class="w-3 h-3 flex-shrink-0" />
                        <span>{{ formatPureCount(card.total) }}</span>
                      </span>
                      <span v-if="card.play_count" class="inline-flex items-center gap-1">
                        <Headphones class="w-3 h-3 flex-shrink-0" />
                        <span>{{ card.play_count }}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <PaginationBar
                v-if="!featuredLoading && featuredLists.length"
                :page="featuredPage"
                :total="featuredTotal"
                :limit="featuredLimit"
                :window-size="5"
                @change="handleFeaturedPageChange"
              />
            </template>
          </div>

          <!-- 3. LEADERBOARD VIEW (Compact SourceDropdown + Board Dropdown Pill + Play All) -->
          <div v-else-if="currentView === 'leaderboard'" class="max-w-5xl mx-auto space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap items-center gap-2">
                <SourceDropdown
                  :model-value="lbSource"
                  :sources="leaderboardSources"
                  @update:model-value="onLeaderboardSourceChange"
                />

                <div v-if="lbBoards.length" ref="boardDropRef" class="relative inline-block">
                  <button
                    type="button"
                    class="h-8 px-3 rounded-full text-xs font-medium flex items-center gap-1.5 border cursor-pointer transition-all hover:opacity-90"
                    style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary); box-shadow: var(--shadow-card);"
                    @click.stop="boardDropOpen = !boardDropOpen"
                  >
                    <span class="max-w-[180px] truncate">{{ currentBoardName }}</span>
                    <span class="text-xs opacity-70">▾</span>
                  </button>
                  <div
                    v-if="boardDropOpen"
                    class="absolute left-0 mt-2 w-60 max-h-80 overflow-y-auto rounded-2xl border p-1.5 z-30"
                    style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-float);"
                  >
                    <button
                      v-for="b in lbBoards"
                      :key="b.id"
                      type="button"
                      class="w-full px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                      :style="b.id === lbBoardId
                        ? 'background: var(--accent-soft); color: var(--accent);'
                        : 'background: transparent; color: var(--text-primary);'"
                      @click.stop="selectBoard(b.id)"
                    >
                      <span class="truncate">{{ b.name }}</span>
                      <Check v-if="b.id === lbBoardId" class="w-3.5 h-3.5 flex-shrink-0" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                :disabled="!lbTracks.length"
                class="h-8 px-3.5 rounded-full text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm hover:opacity-90 disabled:opacity-45 cursor-pointer flex-shrink-0"
                style="background: var(--accent);"
                @click="playTrackBatch(lbTracks, currentBoardName)"
              >
                <Play class="w-3.5 h-3.5 fill-current" />
                <span>播放全部</span>
              </button>
            </div>

            <div v-if="lbLoading" class="py-16 text-center text-sm" style="color: var(--text-muted);">加载榜单中…</div>
            <SongTable
              v-else
              :songs="lbTracks"
              :current-song-id="currentTrackId"
              :is-playing="playerState.playing"
              :favorite-ids="favoriteIds"
              :show-source="false"
              @play="playSingleTrack"
              @toggle-like="toggleFavoriteTrack"
              @download="downloadTrack"
              @add-to-playlist="openAddToPlaylistModal"
              @play-later="playTrackLater"
              @notify="showToast"
            />
          </div>

          <!-- 4. MY PLAYLIST VIEW (试听列表 / 我喜欢的音乐 / Custom Lists) -->
          <div v-else-if="currentView === 'playlist'" class="max-w-5xl mx-auto space-y-5">
            <div
              class="rounded-2xl border p-5 flex flex-wrap items-start justify-between gap-4"
              style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
            >
              <div class="flex items-start gap-4 min-w-0 flex-1">
                <div
                  class="relative w-16 h-16 rounded-2xl overflow-hidden flex items-center justify-center text-white shadow-md flex-shrink-0 group"
                  :class="isCustomActivePlaylist ? 'cursor-pointer' : ''"
                  style="background: var(--accent-gradient);"
                  :title="isCustomActivePlaylist ? '点击自定义歌单封面与简介' : undefined"
                  @click="isCustomActivePlaylist && openEditPlaylistMetaModal()"
                >
                  <img v-if="activePlaylistCover" :src="activePlaylistCover" alt="" class="w-full h-full object-cover">
                  <template v-else>
                    <ListVideo v-if="activePlaylistId === backend.library.defaultId" class="w-7 h-7" />
                    <Heart v-else-if="activePlaylistId === backend.library.favoritesId" class="w-7 h-7" />
                    <ListMusic v-else class="w-7 h-7" />
                  </template>
                  <div
                    v-if="isCustomActivePlaylist"
                    class="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                  >
                    <Pencil class="w-4 h-4" />
                  </div>
                </div>
                <div class="min-w-0 flex-1">
                  <h1 class="text-lg font-bold truncate">{{ activePlaylistName }}</h1>
                  <p class="text-xs mt-0.5" style="color: var(--text-secondary);">共 {{ activePlaylistTracks.length }} 首歌曲</p>
                  <p class="text-xs mt-1.5 leading-relaxed line-clamp-2 whitespace-pre-line" style="color: var(--text-muted);">
                    {{ activePlaylistDesc }}
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-1.5 flex-shrink-0 self-start">
                <button
                  v-if="isCustomActivePlaylist"
                  type="button"
                  title="编辑歌单信息"
                  class="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                  style="color: var(--text-secondary);"
                  @click="openEditPlaylistMetaModal"
                >
                  <Pencil class="w-4 h-4" />
                </button>
                <button
                  v-if="isCustomActivePlaylist"
                  type="button"
                  title="删除歌单"
                  class="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-rose-500/10 hover:text-rose-500"
                  style="color: var(--text-secondary);"
                  @click="confirmDeleteActivePlaylist"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
                <button
                  type="button"
                  :disabled="!activePlaylistTracks.length"
                  class="h-8 px-3.5 rounded-full text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm hover:opacity-90 disabled:opacity-45 cursor-pointer ml-1"
                  style="background: var(--accent);"
                  @click="playPlaylistAt(0)"
                >
                  <Play class="w-3.5 h-3.5 fill-current" />
                  <span>播放全部</span>
                </button>
              </div>
            </div>

            <div
              v-if="playlistBatchMode"
              class="fixed bottom-[90px] left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-2rem)] rounded-full border px-4 py-2 flex flex-wrap items-center justify-between gap-3 backdrop-blur-xl"
              style="background: color-mix(in srgb, var(--bg-card) 92%, transparent); border-color: var(--accent-border); box-shadow: var(--shadow-float);"
            >
              <div class="flex items-center gap-2.5 text-xs">
                <button
                  type="button"
                  class="px-3 py-1 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                  style="border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="toggleSelectAllPlaylistTracks"
                >
                  {{ playlistSelectedIds.length === activePlaylistTracks.length && activePlaylistTracks.length ? '取消全选' : '全选' }}
                </button>
                <span style="color: var(--text-secondary);">已选 {{ playlistSelectedIds.length }} 首</span>
              </div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  :disabled="!playlistSelectedIds.length"
                  class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                  style="border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="batchPlayLaterFromPlaylist"
                >
                  稍后播放
                </button>
                <button
                  type="button"
                  :disabled="!playlistSelectedIds.length"
                  class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                  style="border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="openBatchAddToPlaylistModal"
                >
                  添加到歌单
                </button>
                <button
                  type="button"
                  :disabled="!playlistSelectedIds.length"
                  class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-40"
                  style="border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="openBatchMovePositionModal"
                >
                  移动位置
                </button>
                <button
                  type="button"
                  :disabled="!playlistSelectedIds.length"
                  class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-rose-500/15 text-rose-500 disabled:opacity-40"
                  style="border-color: rgba(244, 63, 94, 0.35);"
                  @click="confirmBatchRemoveFromPlaylist"
                >
                  批量移除
                </button>
                <button
                  type="button"
                  class="h-8 px-3 rounded-full border font-medium cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                  style="border-color: var(--border-subtle); color: var(--text-secondary);"
                  @click="cancelPlaylistBatchMode"
                >
                  取消
                </button>
              </div>
            </div>

            <SongTable
              :songs="activePlaylistTracks"
              :current-song-id="currentTrackId"
              :highlighted-song-id="locatedSongId"
              :is-playing="playerState.playing"
              :favorite-ids="favoriteIds"
              :show-source="true"
              :removable="true"
              :sortable="true"
              :batch-mode="playlistBatchMode"
              :long-press-batch="true"
              :selected-ids="playlistSelectedIds"
              @play="handlePlaylistTrackPlay"
              @toggle-select="togglePlaylistSelectedId"
              @enter-batch="enterPlaylistBatchMode"
              @set-selected-ids="setPlaylistSelectedIds"
              @select-all="selectAllPlaylistTracks"
              @exit-batch="cancelPlaylistBatchMode"
              @reorder="handleTrackReorder"
              @remove="removeTrackFromActivePlaylist"
              @toggle-like="toggleFavoriteTrack"
              @download="downloadTrack"
                @add-to-playlist="openAddToPlaylistModal"
                @play-later="playTrackLater"
                @notify="showToast"
            />
          </div>

          <!-- 5. DOWNLOAD VIEW (1:1 match to preview) -->
          <div v-else-if="currentView === 'download'" class="max-w-5xl mx-auto space-y-5">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="inline-flex p-1 rounded-full border text-xs" style="background: var(--bg-elevated); border-color: var(--border-subtle);">
                <button
                  v-for="tab in downloadTabs"
                  :key="tab.id"
                  type="button"
                  class="px-3.5 py-1 rounded-full font-medium transition-all cursor-pointer"
                  :style="downloadFilter === tab.id
                    ? 'background: var(--bg-card); color: var(--text-primary); box-shadow: var(--shadow-card);'
                    : 'color: var(--text-secondary);'"
                  @click="downloadFilter = tab.id"
                >
                  {{ tab.id === 'all' ? `${tab.label} (${downloadTasks.length})` : tab.label }}
                </button>
              </div>
              <div v-if="downloadTasks.length" class="flex items-center gap-2">
                <button
                  v-if="activeDownloadCount > 0"
                  type="button"
                  class="h-8 px-3.5 rounded-full text-xs font-medium border cursor-pointer hover:opacity-85"
                  style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="pauseAllDownloads"
                >
                  全部暂停
                </button>
                <button
                  v-if="hasResumableDownloads"
                  type="button"
                  class="h-8 px-3.5 rounded-full text-xs font-medium border cursor-pointer hover:opacity-85"
                  style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-primary);"
                  @click="resumeAllDownloads"
                >
                  全部开始
                </button>
                <button
                  v-if="hasCompletedDownloads"
                  type="button"
                  class="h-8 px-3.5 rounded-full text-xs font-medium border cursor-pointer hover:opacity-85"
                  style="background: var(--bg-card); border-color: var(--border-subtle); color: var(--text-secondary);"
                  @click="clearCompletedDownloads"
                >
                  清除已完成
                </button>
              </div>
            </div>

            <div v-if="!filteredDownloads.length" class="py-16 text-center text-sm" style="color: var(--text-muted);">
              暂无下载任务
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="task in filteredDownloads"
                :key="task.id"
                class="group rounded-2xl border p-4 flex items-center justify-between gap-4 transition-colors"
                style="background: var(--bg-card); border-color: var(--border-subtle); box-shadow: var(--shadow-card);"
              >
                <div class="flex items-center gap-3 min-w-0 flex-1">
                  <button
                    type="button"
                    title="播放歌曲"
                    class="relative w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center text-white text-xs font-bold flex-shrink-0 cursor-pointer shadow-sm"
                    :style="!getCachedCover(task.metadata.musicInfo) ? { background: getCoverGradient(task.id) } : undefined"
                    @click="playDownloadedTask(task)"
                  >
                    <img
                      v-if="getCachedCover(task.metadata.musicInfo)"
                      :src="getCachedCover(task.metadata.musicInfo)"
                      alt=""
                      class="w-full h-full object-cover"
                    >
                    <span v-else>{{ task.metadata.musicInfo.name.slice(0, 1) }}</span>
                    <span class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play class="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </button>
                  <div class="min-w-0 flex-1">
                    <div class="text-sm font-medium truncate">
                      {{ task.metadata.musicInfo.name }}
                      <span class="text-xs font-normal" style="color: var(--text-secondary);"> - {{ task.metadata.musicInfo.singer }}</span>
                    </div>
                    <div class="flex items-center gap-3 mt-1.5">
                      <div class="flex-1 max-w-xs h-1.5 rounded-full overflow-hidden" style="background: var(--bg-elevated);">
                        <div class="h-full rounded-full transition-all duration-200" :style="{ width: `${Math.min(100, Math.max(0, task.progress))}%`, background: 'var(--accent)' }" />
                      </div>
                      <span class="text-[11px] tabular-nums truncate" style="color: var(--text-muted);">
                        {{ formatDownloadMeta(task) }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                  <span
                    class="text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0"
                    :style="task.isComplate
                      ? 'background: var(--accent-soft); color: var(--accent);'
                      : 'background: var(--bg-elevated); color: var(--text-secondary);'"
                  >
                    {{ task.isComplate ? '已完成' : (task.statusText || '下载中') }}
                  </span>
                  <button
                    v-if="!task.isComplate && task.status === 'run'"
                    type="button"
                    class="h-7 px-2.5 rounded-full text-xs border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                    style="border-color: var(--border-subtle); color: var(--text-secondary);"
                    @click="void backend.downloads.pause([task.id])"
                  >
                    暂停
                  </button>
                  <button
                    v-else-if="!task.isComplate"
                    type="button"
                    class="h-7 px-2.5 rounded-full text-xs text-white cursor-pointer hover:opacity-90"
                    style="background: var(--accent);"
                    @click="void backend.downloads.resume([task.id])"
                  >
                    继续
                  </button>
                  <button
                    v-if="task.isComplate && task.metadata.filePath"
                    type="button"
                    title="打开文件所在位置"
                    class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
                    style="color: var(--text-secondary);"
                    @click="locateDownloadedFile(task)"
                  >
                    <FolderOpen class="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    title="移除任务"
                    class="w-7 h-7 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-500/15 text-rose-500 cursor-pointer"
                    @click="openRemoveDownloadModal(task)"
                  >
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 6. SETTING VIEW -->
          <SettingsView
            v-else-if="currentView === 'setting'"
            key="view-setting"
            :backend="backend"
            :dark-mode="darkMode"
            :color-theme="colorTheme"
            :user-sources="userSources"
            @toggle-dark="toggleDarkMode"
            @set-color-theme="setColorTheme"
            @open-source-modal="openSourceModal"
            @settings-updated="handleSettingsUpdated"
            @library-changed="refreshLibrary"
            @notify="showToast"
          />
          </Transition>
        </main>
      </div>
    </div>

    <!-- BOTTOM PLAYBAR (1:1 match to preview — no redundant bottom-right "^ 详情") -->
    <footer class="relative flex-shrink-0 border-t z-30 ur-glass-bar" style="border-color: var(--border-subtle);">
      <div class="absolute top-0 left-0 right-0 h-3 -translate-y-1/2 cursor-pointer group z-10" @click="onPlaybarSeek">
        <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] group-hover:h-[5px] transition-all" style="background: var(--border-subtle);">
          <div class="h-full transition-all duration-150" :style="{ width: `${playbarProgressPct}%`, background: 'var(--accent)' }" />
        </div>
        <span
          class="absolute top-1/2 w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md"
          :style="{ left: `${playbarProgressPct}%`, background: 'var(--accent)' }"
        />
      </div>

      <div class="h-[74px] px-4 sm:px-6 flex items-center justify-between gap-4">
        <!-- Left: Pure 2-line Cover + Title/Artist + Inline Live Lyric in the open slot to the right -->
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <button
            type="button"
            title="展开播放详情页"
            class="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 group shadow-sm flex items-center justify-center text-white font-bold cursor-pointer"
            :style="!playerState.cover ? { background: getCoverGradient(currentTrackId || 'lx') } : undefined"
            @click="detailOpen = true"
          >
            <img v-if="playerState.cover" :src="playerState.cover" alt="" class="w-full h-full object-cover">
            <span v-else>{{ (playerState.title || '♪').slice(0, 1) }}</span>
            <div class="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
              <Maximize2 class="w-5 h-5" />
            </div>
          </button>

          <div class="min-w-0 max-w-[168px] sm:max-w-[200px] flex-shrink-0">
            <div class="flex items-center gap-1.5 min-w-0">
              <MarqueeText
                :text="playerState.title || 'LX Music UR'"
                text-class="text-sm font-semibold"
                class="flex-1"
                style="color: var(--text-primary);"
              />
              <img
                v-if="currentTrackSourceIcon"
                :src="currentTrackSourceIcon.iconSrc"
                :alt="currentTrackSourceIcon.name"
                :title="currentTrackSourceIcon.name"
                class="w-4 h-4 rounded-sm object-contain flex-shrink-0"
              >
            </div>
            <div class="mt-0.5 min-w-0">
              <MarqueeText
                :text="playerState.artist || playerState.status || '等待播放'"
                text-class="text-xs"
                style="color: var(--text-secondary);"
              />
            </div>
          </div>

          <button
            v-if="playerStatusText"
            type="button"
            title="点击展开播放详情页"
            class="hidden md:flex items-center gap-1.5 min-w-0 flex-1 pl-2 h-7 text-left cursor-pointer"
            @click="detailOpen = true"
          >
            <AlertCircle v-if="isPlayerStatusError" class="w-3.5 h-3.5 flex-shrink-0 text-rose-500" />
            <Loader2 v-else class="w-3.5 h-3.5 flex-shrink-0 animate-spin" style="color: var(--accent);" />
            <span
              class="text-xs font-medium truncate"
              :class="isPlayerStatusError ? 'text-rose-500' : ''"
              :style="!isPlayerStatusError ? { color: 'var(--accent)' } : undefined"
              :title="playerStatusText"
            >
              {{ playerStatusText }}
            </span>
          </button>
          <button
            v-else-if="currentLyricText"
            type="button"
            title="点击展开播放详情页"
            class="hidden md:flex items-center min-w-0 flex-1 pl-2 h-7 text-left cursor-pointer group/lrc"
            @click="detailOpen = true"
          >
            <span
              class="text-xs truncate transition-opacity group-hover/lrc:opacity-100 opacity-85"
              style="color: var(--text-secondary);"
              :title="currentLyricText"
            >
              {{ currentLyricText }}
            </span>
          </button>
        </div>

        <!-- Center: Native <button> Controls -->
        <div class="flex flex-col items-center gap-1">
          <div class="flex items-center gap-3">
            <button
              type="button"
              aria-label="上一首"
              class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-transform active:scale-90 cursor-pointer"
              style="color: var(--text-primary);"
              @click="void backend.player.previous()"
            >
              <SkipBack class="w-4 h-4 fill-current" />
            </button>
            <button
              type="button"
              aria-label="播放/暂停"
              class="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform active:scale-95"
              style="background: var(--accent);"
              @click="backend.player.toggle()"
            >
              <Loader2 v-if="isPlayerStatusLoading && !playerState.playing" class="w-5 h-5 animate-spin" />
              <Pause v-else-if="playerState.playing" class="w-5 h-5 fill-current" />
              <Play v-else class="w-5 h-5 fill-current ml-0.5" />
            </button>
            <button
              type="button"
              aria-label="下一首"
              class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-transform active:scale-90 cursor-pointer"
              style="color: var(--text-primary);"
              @click="void backend.player.next()"
            >
              <SkipForward class="w-4 h-4 fill-current" />
            </button>
          </div>
          <div class="text-[11px] tabular-nums" style="color: var(--text-muted);">
            <span>{{ formatTime(playerState.position) }}</span> / <span>{{ formatTime(playerState.duration) }}</span>
          </div>
        </div>

        <!-- Right: Heart + Mode + Volume + Queue Pill -->
        <div class="flex items-center justify-end gap-1.5 sm:gap-2 flex-1 min-w-0">
          <button
            type="button"
            aria-label="喜欢"
            class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
            :style="currentTrackLiked ? 'color: #f43f5e;' : 'color: var(--text-secondary);'"
            @click="toggleCurrentTrackLike"
          >
            <Heart class="w-4 h-4 transition-transform" :class="currentTrackLiked ? 'fill-current ur-heart-pop' : ''" />
          </button>

          <button
            v-if="currentTrackId && playerState.playlistId"
            type="button"
            title="定位当前歌曲"
            class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer transition-colors"
            style="color: var(--text-secondary);"
            @click="locateCurrentSong"
          >
            <Crosshair class="w-4 h-4" />
          </button>

          <button
            type="button"
            :title="desktopLrc ? '关闭桌面歌词' : '开启桌面歌词'"
            aria-label="切换桌面歌词"
            class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            :style="desktopLrc ? 'color: var(--accent); background: var(--accent-soft);' : 'color: var(--text-secondary);'"
            @click="toggleDesktopLyric"
          >
            <Subtitles class="w-4 h-4" />
          </button>

          <button
            type="button"
            aria-label="切换播放模式"
            class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10"
            style="color: var(--text-secondary);"
            @click="cyclePlayMode"
          >
            <Shuffle v-if="playMode === 1" class="w-4 h-4" />
            <Repeat1 v-else-if="playMode === 2" class="w-4 h-4" />
            <Repeat v-else class="w-4 h-4" />
          </button>

          <div class="hidden md:flex items-center gap-1.5 px-2" @wheel.prevent="onVolumeWheel">
            <button
              type="button"
              aria-label="静音"
              class="w-6 h-6 flex items-center justify-center"
              style="color: var(--text-secondary);"
              @click="toggleMute"
            >
              <VolumeX v-if="playerState.muted || playerState.volume === 0" class="w-4 h-4" />
              <Volume2 v-else class="w-4 h-4" />
            </button>
            <input
              type="range"
              min="0"
              max="100"
              :value="playerState.muted ? 0 : Math.round(playerState.volume * 100)"
              class="w-20 h-4 cursor-pointer outline-none"
              :style="{ '--range-pct': `${playerState.muted ? 0 : Math.round(playerState.volume * 100)}%` }"
              aria-label="音量"
              @input="onVolumeSlider(Number(($event.target as HTMLInputElement).value))"
            >
            <span class="text-[11px] tabular-nums w-8 text-right select-none" style="color: var(--text-muted);">
              {{ playerState.muted ? 0 : Math.round(playerState.volume * 100) }}%
            </span>
          </div>

          <button
            type="button"
            aria-label="播放队列"
            class="h-8 px-2.5 rounded-lg flex items-center gap-1.5 text-xs font-medium border hover:opacity-80"
            style="background: var(--bg-elevated); color: var(--text-primary); border-color: var(--border-subtle);"
            @click="openQueue"
          >
            <ListMusic class="w-4 h-4" />
            <span class="tabular-nums">{{ queueTotalCount }}</span>
          </button>
        </div>
      </div>
    </footer>

    <!-- FULLSCREEN PLAY DETAIL OVERLAY -->
    <PlayDetailOverlay
      v-model:open="detailOpen"
      :backend="backend"
      :track="currentTrackObj ?? undefined"
      :track-id="currentTrackId"
      :title="playerState.title"
      :artist="playerState.artist"
      :album="currentTrackObj?.meta.albumName || ''"
      :cover="playerState.cover ?? undefined"
      :playing="playerState.playing"
      :position="playerState.position"
      :duration="playerState.duration"
      :volume="playerState.volume"
      :muted="playerState.muted"
      :liked="currentTrackLiked"
      :play-mode="playMode"
      :desktop-lrc="desktopLrc"
      :audio-visualization="audioVisualization"
      :sound-effect-active="soundEffectActive"
      :lyrics="currentLyrics"
      :active-lyric-index="playerState.lyric.index"
      @toggle-play="backend.player.toggle()"
      @prev="void backend.player.previous()"
      @next="void backend.player.next()"
      @seek="handleSeek"
      @toggle-like="toggleCurrentTrackLike"
      @cycle-mode="cyclePlayMode"
      @toggle-mute="toggleMute"
      @set-volume="handleSetVolume"
      @open-queue="openQueue"
      @open-sound-effect="soundModalOpen = true"
      @toggle-desktop-lrc="toggleDesktopLyric"
      @toggle-audio-visualization="toggleAudioVisualization"
      @notify="showToast"
    />

    <!-- SOUND EFFECTS MODAL -->
    <SoundEffectModal
      v-model:open="soundModalOpen"
      :playback-rate="playerState.rate"
      @active-change="handleSoundEffectActive"
      @notify="showToast"
    />

    <!-- PLAY QUEUE DRAWER (z-[52]/z-[53] above PlayDetail) -->
    <PlayQueueDrawer
      v-model:open="queueOpen"
      :playlist="queueData.playlist"
      :later="queueData.later"
      :current-song-id="currentTrackId"
      @play-index="playQueueIndex"
      @remove-later="handleRemoveLater"
      @clear-later="() => { backend.player.clearQueue(); refreshQueue() }"
    />

    <!-- SOURCE MANAGER MODAL -->
    <SourceManagerModal
      v-model:open="sourceModalOpen"
      :sources="userSources"
      :active-api-source="activeApiSource"
      :importing-url="importingSourceUrl"
      @select-source="selectUserSource"
      @remove-source="removeUserSource"
      @import-files="importLocalSourceFiles"
      @import-scripts="importDroppedSourceScripts"
      @import-url="importOnlineSourceUrl"
      @notify="showToast"
    />

    <!-- OPEN PLAYLIST LINK MODAL -->
    <div
      v-if="playlistLinkModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="playlistLinkModalOpen = false"
    >
      <div
        class="w-full max-w-md rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold">打开歌单链接或 ID</h3>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            style="color: var(--text-muted);"
            @click="playlistLinkModalOpen = false"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="text-xs flex-shrink-0" style="color: var(--text-secondary);">音源平台</span>
            <SourceDropdown
              :model-value="playlistLinkSource"
              :sources="onlineOnlySources"
              @update:model-value="handlePlaylistLinkSourceChange"
            />
          </div>
          <input
            v-model="playlistLinkInput"
            type="text"
            placeholder="粘贴歌单分享链接或歌单 ID（支持自动识别常见平台链接）"
            class="w-full h-10 px-3.5 rounded-xl border text-sm outline-none"
            style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            @input="autoDetectPlaylistSource"
            @keyup.enter="submitOpenPlaylistLink"
          >
          <p class="text-[11px]" style="color: var(--text-muted);">
            支持网易云音乐、QQ 音乐、酷狗、酷我、咪咕歌单链接或纯数字 / 酷狗码 ID。
          </p>
        </div>

        <div class="flex items-center justify-end gap-2">
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-medium border cursor-pointer"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="playlistLinkModalOpen = false"
          >
            取消
          </button>
          <button
            type="button"
            :disabled="playlistLinkLoading"
            class="h-9 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer disabled:opacity-50"
            style="background: var(--accent);"
            @click="submitOpenPlaylistLink"
          >
            {{ playlistLinkLoading ? '解析中…' : '打开歌单' }}
          </button>
        </div>
      </div>
    </div>

    <!-- DOWNLOAD QUALITY PICKER MODAL -->
    <div
      v-if="downloadPickerTrack"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="closeDownloadPicker"
    >
      <div
        class="w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-base font-bold">选择下载音质</h3>
            <p class="text-xs truncate mt-0.5" style="color: var(--text-secondary);">
              {{ downloadPickerBatchTracks.length > 1
                ? `已选 ${downloadPickerBatchTracks.length} 首歌曲（不支持所选音质时自动降级）`
                : `${downloadPickerTrack.name} · ${downloadPickerTrack.singer}` }}
            </p>
          </div>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0 cursor-pointer"
            style="color: var(--text-muted);"
            @click="closeDownloadPicker"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="space-y-2">
          <button
            v-for="opt in downloadQualityOptions"
            :key="opt.type"
            type="button"
            class="w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            @click="confirmDownloadQuality(opt.type, opt.label)"
          >
            <div class="flex items-center gap-2.5 min-w-0">
              <span
                class="text-[10px] font-semibold px-1.5 py-0.5 rounded border flex-shrink-0"
                style="border-color: var(--accent-border); color: var(--accent);"
              >
                {{ opt.badge }}
              </span>
              <span class="text-sm font-medium truncate">{{ opt.label }}</span>
            </div>
            <span
              v-if="downloadPickerBatchTracks.length <= 1"
              class="text-xs tabular-nums flex-shrink-0"
              style="color: var(--text-muted);"
            >
              {{ opt.size || '未知大小' }}
            </span>
          </button>
        </div>
      </div>
    </div>

    <!-- MOVE TRACK POSITION MODAL -->
    <div
      v-if="movePosModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="movePosModalOpen = false"
    >
      <div
        class="w-full max-w-xs rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div>
          <h3 class="text-base font-bold">移动歌曲位置</h3>
          <p class="text-xs mt-0.5" style="color: var(--text-secondary);">
            将 {{ movePosIds.length > 1 ? `已选 ${movePosIds.length} 首歌曲` : `「${movePosLabel}」` }}移动到第几位（1 ～ {{ activePlaylistTracks.length }}）
          </p>
        </div>
        <input
          v-model="movePosTargetInput"
          type="number"
          min="1"
          :max="activePlaylistTracks.length"
          placeholder="输入目标序号"
          class="w-full h-10 px-3.5 rounded-xl border text-sm outline-none tabular-nums"
          style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
          @keyup.enter="submitMovePosition"
        >
        <div class="flex items-center justify-end gap-2">
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-medium border cursor-pointer"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="movePosModalOpen = false"
          >
            取消
          </button>
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer"
            style="background: var(--accent);"
            @click="submitMovePosition"
          >
            确定移动
          </button>
        </div>
      </div>
    </div>

    <!-- ADD TO PLAYLIST MODAL -->
    <div
      v-if="addToPlaylistTrack"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="closeAddToPlaylistModal"
    >
      <div
        class="w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-base font-bold">添加到歌单</h3>
            <p class="text-xs truncate mt-0.5" style="color: var(--text-secondary);">
              {{ addToPlaylistBatchTracks.length > 1 ? `已选 ${addToPlaylistBatchTracks.length} 首歌曲` : `${addToPlaylistTrack.name} · ${addToPlaylistTrack.singer}` }}
            </p>
          </div>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0 cursor-pointer"
            style="color: var(--text-muted);"
            @click="closeAddToPlaylistModal"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="max-h-60 overflow-y-auto space-y-1">
          <button
            v-for="pl in playlists"
            :key="pl.id"
            type="button"
            class="w-full px-3 py-2.5 rounded-xl text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/10"
            style="color: var(--text-primary);"
            @click="commitAddTrackToPlaylist(pl.id, pl.name)"
          >
            <span class="flex items-center gap-2.5 min-w-0">
              <ListVideo v-if="pl.id === backend.library.defaultId" class="w-4 h-4 flex-shrink-0" style="color: var(--accent);" />
              <Heart v-else-if="pl.id === backend.library.favoritesId" class="w-4 h-4 flex-shrink-0 text-rose-500" />
              <ListMusic v-else class="w-4 h-4 flex-shrink-0" style="color: var(--text-secondary);" />
              <span class="truncate font-medium">{{ pl.name }}</span>
            </span>
            <span class="flex items-center gap-1.5 flex-shrink-0">
              <span
                v-if="addToPlaylistExistingIds.has(pl.id)"
                class="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                style="background: var(--accent-soft); color: var(--accent);"
              >
                已存在
              </span>
              <span class="text-xs tabular-nums" style="color: var(--text-muted);">{{ playlistCounts[pl.id] ?? 0 }}</span>
            </span>
          </button>
        </div>

        <div class="pt-2 border-t flex items-center gap-2" style="border-color: var(--border-subtle);">
          <input
            v-model="quickNewPlaylistName"
            type="text"
            placeholder="或输入新歌单名直接创建并加入…"
            class="flex-1 min-w-0 h-9 px-3 rounded-xl border text-xs outline-none"
            style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            @keyup.enter="createAndAddTrackToPlaylist"
          >
          <button
            type="button"
            class="h-9 px-3 rounded-xl text-xs font-semibold text-white flex-shrink-0 cursor-pointer"
            style="background: var(--accent);"
            @click="createAndAddTrackToPlaylist"
          >
            新建并加入
          </button>
        </div>
      </div>
    </div>

    <!-- EDIT CUSTOM PLAYLIST META MODAL -->
    <div
      v-if="editPlaylistMetaOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="editPlaylistMetaOpen = false"
    >
      <div
        class="w-full max-w-md rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-center justify-between">
          <h3 class="text-base font-bold">编辑歌单信息</h3>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            style="color: var(--text-muted);"
            @click="editPlaylistMetaOpen = false"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div class="flex items-center gap-4">
          <div
            class="w-20 h-20 rounded-2xl overflow-hidden flex items-center justify-center text-white flex-shrink-0 border"
            style="background: var(--accent-gradient); border-color: var(--border-subtle);"
          >
            <img v-if="editPlaylistForm.cover" :src="editPlaylistForm.cover" alt="" class="w-full h-full object-cover">
            <ListMusic v-else class="w-8 h-8" />
          </div>
          <div class="flex-1 min-w-0 space-y-2">
            <div class="flex flex-wrap items-center gap-2">
              <label
                class="h-8 px-3 rounded-full text-xs font-medium border inline-flex items-center gap-1.5 cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
              >
                <ImagePlus class="w-3.5 h-3.5" />
                <span>选择本地图片</span>
                <input type="file" accept="image/*" class="hidden" @change="handleCoverFileUpload">
              </label>
              <button
                v-if="editPlaylistForm.cover"
                type="button"
                class="h-8 px-3 rounded-full text-xs border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
                style="border-color: var(--border-subtle); color: var(--text-secondary);"
                @click="editPlaylistForm.cover = ''"
              >
                恢复默认
              </button>
            </div>
            <input
              v-model="editPlaylistForm.cover"
              type="text"
              placeholder="或粘贴图片链接 (https://...)"
              class="w-full h-8 px-3 rounded-xl border text-xs outline-none"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            >
          </div>
        </div>

        <div class="space-y-3">
          <div class="space-y-1">
            <label class="text-xs font-medium" style="color: var(--text-secondary);">歌单名称</label>
            <input
              v-model="editPlaylistForm.name"
              type="text"
              placeholder="输入歌单名称"
              class="w-full h-9 px-3 rounded-xl border text-sm outline-none"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            >
          </div>
          <div class="space-y-1">
            <label class="text-xs font-medium" style="color: var(--text-secondary);">歌单描述</label>
            <textarea
              v-model="editPlaylistForm.desc"
              rows="3"
              placeholder="写点关于这个歌单的介绍或心情…"
              class="w-full p-3 rounded-xl border text-xs leading-relaxed outline-none resize-none"
              style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
            />
          </div>
        </div>

        <div class="flex items-center justify-end gap-2">
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-medium border cursor-pointer"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="editPlaylistMetaOpen = false"
          >
            取消
          </button>
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-semibold text-white cursor-pointer"
            style="background: var(--accent);"
            @click="saveEditPlaylistMeta"
          >
            保存修改
          </button>
        </div>
      </div>
    </div>

    <!-- CREATE PLAYLIST MODAL -->
    <div
      v-if="createPlaylistModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="createPlaylistModalOpen = false"
    >
      <div class="w-full max-w-sm rounded-2xl border shadow-2xl p-5 space-y-4" style="background: var(--bg-card); border-color: var(--border-subtle);">
        <h3 class="font-semibold text-base">新建歌单</h3>
        <input
          v-model="newPlaylistName"
          type="text"
          placeholder="输入歌单名称"
          class="w-full h-10 px-3.5 rounded-xl text-sm border outline-none"
          style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
          @keyup.enter="confirmCreatePlaylist"
        >
        <div class="flex justify-end gap-2">
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-medium border"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="createPlaylistModalOpen = false"
          >
            取消
          </button>
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-semibold text-white"
            style="background: var(--accent);"
            @click="confirmCreatePlaylist"
          >
            创建
          </button>
        </div>
      </div>
    </div>

    <!-- BACKEND DIALOG MODAL -->
    <div
      v-if="dialogState"
      class="fixed inset-0 z-[58] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
    >
      <div class="w-full max-w-sm rounded-2xl border shadow-2xl p-5 space-y-4" style="background: var(--bg-card); border-color: var(--border-subtle);">
        <p class="text-sm leading-relaxed whitespace-pre-wrap">{{ dialogState.message }}</p>
        <div class="flex justify-end gap-2">
          <button
            v-if="dialogState.showCancel"
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-medium border"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="resolveDialog(false)"
          >
            {{ dialogState.cancelButtonText || '取消' }}
          </button>
          <button
            type="button"
            class="h-9 px-4 rounded-xl text-xs font-semibold text-white"
            style="background: var(--accent);"
            @click="resolveDialog(true)"
          >
            {{ dialogState.confirmButtonText || '确定' }}
          </button>
        </div>
      </div>
    </div>

    <!-- REMOVE DOWNLOAD TASK MODAL -->
    <div
      v-if="removeDownloadTarget"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="closeRemoveDownloadModal"
    >
      <div
        class="w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="text-base font-bold">移除下载任务</h3>
            <p class="text-xs truncate mt-0.5" style="color: var(--text-secondary);">
              {{ removeDownloadTarget.metadata.musicInfo.name }} · {{ removeDownloadTarget.metadata.musicInfo.singer }}
            </p>
          </div>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 flex-shrink-0 cursor-pointer"
            style="color: var(--text-muted);"
            @click="closeRemoveDownloadModal"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <label
          v-if="removeDownloadTarget.metadata.filePath"
          class="flex items-center gap-2.5 text-xs cursor-pointer select-none p-3 rounded-xl border"
          style="background: var(--bg-elevated); border-color: var(--border-subtle); color: var(--text-primary);"
        >
          <input
            v-model="removeDownloadDeleteFile"
            type="checkbox"
            class="w-4 h-4 rounded cursor-pointer flex-shrink-0"
          >
          <span>同时删除本地已下载文件</span>
        </label>

        <div class="flex justify-end gap-2">
          <button
            type="button"
            class="h-8 px-3.5 rounded-full text-xs border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="closeRemoveDownloadModal"
          >
            取消
          </button>
          <button
            type="button"
            class="h-8 px-4 rounded-full text-xs font-semibold text-white bg-rose-500 hover:bg-rose-600 cursor-pointer transition-colors"
            @click="confirmRemoveDownloadTask"
          >
            确认移除
          </button>
        </div>
      </div>
    </div>

    <!-- BACKEND SYSTEM / SOURCE ALERT DIALOG -->
    <div
      v-if="activeSystemDialog"
      class="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm"
      @click.self="resolveSystemDialog(false)"
    >
      <div
        class="w-full max-w-md rounded-2xl border p-5 shadow-2xl space-y-4"
        style="background: var(--bg-card); border-color: var(--border-subtle);"
      >
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base font-bold">提示</h3>
          <button
            type="button"
            class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            style="color: var(--text-secondary);"
            @click="resolveSystemDialog(false)"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <div
          class="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words max-h-[52vh] overflow-y-auto"
          :class="activeSystemDialog.selection ? 'select-text' : ''"
          style="color: var(--text-secondary);"
        >
          {{ activeSystemDialog.message }}
        </div>

        <div class="flex justify-end gap-2 pt-1">
          <button
            v-if="activeSystemDialog.showCancel"
            type="button"
            class="h-8 px-3.5 rounded-full text-xs border cursor-pointer hover:bg-black/5 dark:hover:bg-white/10"
            style="border-color: var(--border-subtle); color: var(--text-secondary);"
            @click="resolveSystemDialog(false)"
          >
            {{ activeSystemDialog.cancelButtonText || '关闭' }}
          </button>
          <button
            type="button"
            class="h-8 px-4 rounded-full text-xs font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
            style="background: var(--accent);"
            @click="resolveSystemDialog(true)"
          >
            {{ activeSystemDialog.confirmButtonText || '确定' }}
          </button>
        </div>
      </div>
    </div>

    <!-- TOAST -->
    <div
      class="fixed top-16 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full text-xs font-medium text-white shadow-lg transition-all duration-200 pointer-events-none"
      :class="toastMsg ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'"
      style="background: rgba(15, 23, 42, 0.9);"
    >
      {{ toastMsg }}
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  Search,
  Tag,
  Link2,
  Pencil,
  Headphones,
  Music,
  ImagePlus,
  Disc3,
  BarChart3,
  Download,
  SlidersHorizontal,
  Plus,
  ListVideo,
  Heart,
  ListMusic,
  PlugZap,
  Moon,
  Sun,
  Minus,
  X,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  Shuffle,
  Volume2,
  VolumeX,
  Maximize2,
  Crosshair,
  ListPlus,
  ChevronLeft,
  ChevronRight,
  Check,
  Trash2,
  RefreshCw,
  FolderOpen,
  Subtitles,
  Loader2,
  AlertCircle,
} from 'lucide-vue-next'
import { existsSync, readFileSync, unlinkSync } from 'node:fs'
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import type { LxBackend } from '@renderer/backend'
import { setDialogHandler } from '@renderer/backend/dialog'
import { LIST_IDS } from '@common/constants'
import { compareVer } from '@common/utils'
import { getVersionInfo } from '@renderer/utils/update'
import { appSetting } from '@renderer/store/setting'
import { status as livePlayerStatus } from '@renderer/store/player/state'
import { openDirInExplorer } from '@renderer/utils/ipc'
import { getList as getHotSearchList } from '@renderer/store/hotSearch'
import { addHistoryWord, clearHistoryList, getHistoryList, removeHistoryWord } from '@renderer/store/search/action'
import { historyList as searchHistoryList } from '@renderer/store/search/state'
import musicSdk from '@renderer/utils/musicSdk'
import { httpFetch } from '@renderer/utils/request'
import { setTempList, updateListMusicsPosition } from '@renderer/store/list/action'
import SourceDropdown from './components/SourceDropdown.vue'
import PaginationBar from './components/PaginationBar.vue'
import SettingsView from './components/SettingsView.vue'
import SongTable from './components/SongTable.vue'
import MarqueeText from './components/MarqueeText.vue'
import PlayDetailOverlay from './components/PlayDetailOverlay.vue'
import SoundEffectModal from './components/SoundEffectModal.vue'
import PlayQueueDrawer from './components/PlayQueueDrawer.vue'
import SourceManagerModal from './components/SourceManagerModal.vue'
import { formatTime, getCoverGradient, getSourceMeta, unwrapTrack, type SourceId } from './sources'
import { getCachedCover } from './coverLoader'

const props = defineProps<{
  backend: LxBackend
}>()

const navItems = [
  { id: 'search', label: '搜索音乐', icon: Search },
  { id: 'songlist', label: '发现歌单', icon: Disc3 },
  { id: 'leaderboard', label: '排行榜', icon: BarChart3 },
  { id: 'download', label: '下载管理', icon: Download },
  { id: 'setting', label: '设置', icon: SlidersHorizontal },
] as const

type ViewId = 'search' | 'songlist' | 'leaderboard' | 'download' | 'setting' | 'playlist'

const currentView = ref<ViewId>('search')
const darkMode = ref(document.documentElement.classList.contains('ur-dark'))
const COLOR_THEME_STORAGE_KEY = 'lx-ur-color-theme'
type ColorThemeId = 'sky' | 'emerald'
function loadSavedColorTheme(): ColorThemeId {
  try {
    const saved = localStorage.getItem(COLOR_THEME_STORAGE_KEY)
    if (saved === 'emerald' || saved === 'sky') return saved
  } catch {}
  return 'sky'
}
const colorTheme = ref<ColorThemeId>(loadSavedColorTheme())
document.documentElement.dataset.urTheme = colorTheme.value

function setColorTheme(next: ColorThemeId) {
  colorTheme.value = next
  document.documentElement.dataset.urTheme = next
  try {
    localStorage.setItem(COLOR_THEME_STORAGE_KEY, next)
  } catch {}
  showToast(next === 'sky' ? '已切换为「晴空淡蓝」主题' : '已切换为「翡翠清绿」主题')
}
const searchInputRef = ref<HTMLInputElement | null>(null)

// Player reactive state
const playerState = ref(props.backend.player.getState())
const currentLyrics = ref<Array<{ text: string, time: number, extendedLyrics?: string[] }>>([])
const detailOpen = ref(false)
const soundModalOpen = ref(false)
const soundEffectActive = ref(false)
const queueOpen = ref(false)
const queueData = ref(props.backend.player.getQueue())
const playMode = ref(0) // 0: listLoop, 1: random, 2: singleLoop
const desktopLrc = computed(() => Boolean(appSetting['desktopLyric.enable']))
const audioVisualization = ref(true)
const downloadEnabled = ref(true)

// Library state
const playlists = ref<Array<{ id: string, name: string }>>([])
const playlistCounts = reactive<Record<string, number>>({})
const favoriteIds = ref(new Set<string>())
const activePlaylistId = ref<string>(props.backend.library.defaultId)
const activePlaylistTracks = ref<LX.Music.MusicInfo[]>([])
const createPlaylistModalOpen = ref(false)
const addToPlaylistTrack = ref<LX.Music.MusicInfo | null>(null)
const addToPlaylistBatchTracks = ref<LX.Music.MusicInfo[]>([])
const addToPlaylistExistingIds = ref<Set<string>>(new Set())
const playlistBatchMode = ref(false)
const playlistSelectedIds = ref<string[]>([])
const movePosModalOpen = ref(false)
const movePosIds = ref<string[]>([])
const movePosLabel = ref('')
const movePosTargetInput = ref('1')
const downloadPickerTrack = ref<LX.Music.MusicInfoOnline | null>(null)
const downloadPickerBatchTracks = ref<LX.Music.MusicInfoOnline[]>([])

interface DownloadQualityOption {
  type: LX.Quality
  badge: string
  label: string
  size: string
}

const QUALITY_META: Array<{ type: LX.Quality, badge: string, label: string }> = [
  { type: '128k', badge: '128K', label: '标准音质 (MP3 128k)' },
  { type: '320k', badge: 'HQ', label: '高品质 (MP3 320k)' },
  { type: 'flac', badge: 'SQ', label: '无损音质 (FLAC)' },
  { type: 'flac24bit', badge: 'HR', label: 'Hi-Res 母带 (FLAC 24bit)' },
]

const downloadQualityOptions = computed<DownloadQualityOption[]>(() => {
  const song = downloadPickerTrack.value
  if (!song) return []
  if (downloadPickerBatchTracks.value.length > 1) {
    return QUALITY_META.map(m => ({ ...m, size: '' }))
  }
  const sizeMap = new Map<string, string>()
  for (const item of song.meta.qualitys ?? []) {
    if (item?.type) sizeMap.set(item.type, item.size ?? '')
  }
  const q = song.meta._qualitys ?? {}
  const available = QUALITY_META.filter(m => Boolean(q[m.type]) || sizeMap.has(m.type)).map(m => ({
    ...m,
    size: sizeMap.get(m.type) ?? '',
  }))
  if (available.length) return available
  return [{ type: '128k', badge: '128K', label: '标准音质 (128k)', size: '' }]
})
const playlistLinkModalOpen = ref(false)
const playlistLinkInput = ref('')
const playlistLinkSource = ref<SourceId>('wy')
const playlistLinkLoading = ref(false)
const quickNewPlaylistName = ref('')
const newPlaylistName = ref('')

// Sources
const catalogSources = props.backend.catalog.sources()
const trackSearchSources = ref<SourceId[]>(catalogSources.trackSearch as SourceId[])
const playlistSearchSources = ref<SourceId[]>(catalogSources.playlistSearch as SourceId[])
const leaderboardSources = ref<SourceId[]>(catalogSources.leaderboard as SourceId[])
const onlineOnlySources = computed<SourceId[]>(() => leaderboardSources.value.filter(s => s !== 'all'))

// Search state
const searchBoxRef = ref<HTMLElement | null>(null)
const searchQuery = ref('')
watch(currentView, (view, prev) => {
  if (prev === 'search' && view !== 'search' && appSetting['odc.isAutoClearSearchInput']) {
    searchQuery.value = ''
  }
})
const searchSource = ref<SourceId>('all')
const hasSearched = ref(false)
const hotSearchWords = ref<string[]>([])
const hotSearchLoading = ref(false)
const tipSuggestions = ref<string[]>([])
const tipListOpen = ref(false)
const tipActiveIndex = ref(-1)
let tipSearchTimer: ReturnType<typeof setTimeout> | null = null
const searchType = ref<'music' | 'songlist'>('music')
const searchPage = ref(1)
const searchTotal = ref(0)
const searchLimit = ref(30)
const searchLoading = ref(false)
const searchTracks = ref<LX.Music.MusicInfo[]>([])
type RemotePlaylist = Awaited<ReturnType<LxBackend['catalog']['featuredPlaylists']>>['items'][number]
type PlayerSnapshot = ReturnType<LxBackend['player']['getState']>

const searchPlaylists = ref<RemotePlaylist[]>([])
const batchSelectMode = ref(false)
const selectedSongIds = ref<string[]>([])

// Featured SongList state
interface FeaturedTagItem {
  id: string
  name: string
}
interface FeaturedTagGroup {
  name: string
  list: FeaturedTagItem[]
}

const featuredSource = ref<SourceId>((onlineOnlySources.value[0] ?? 'wy'))
const featuredSorts = ref<Array<{ id: string, name: string }>>([])
const featuredSortId = ref('')
const featuredTagId = ref('')
const featuredTagName = ref('全部分类')
const featuredHotTags = ref<FeaturedTagItem[]>([])
const featuredTagGroups = ref<FeaturedTagGroup[]>([])
const featuredTagsLoading = ref(false)
const tagDropOpen = ref(false)
const tagDropRef = ref<HTMLElement | null>(null)
const featuredPage = ref(1)
const featuredTotal = ref(0)
const featuredLimit = ref(30)
const featuredLoading = ref(false)
const featuredLists = ref<RemotePlaylist[]>([])
const remotePlaylistDetail = ref<RemotePlaylist | null>(null)

function playRemotePlaylist() {
  const detail = remotePlaylistDetail.value
  if (detail) void playTrackBatch(remotePlaylistTracks.value, detail.name)
}
const remotePlaylistReturnView = ref<'search' | 'songlist'>('songlist')
const sidebarActiveNav = computed<ViewId>(() => (
  currentView.value === 'songlist' && remotePlaylistDetail.value
    ? remotePlaylistReturnView.value
    : currentView.value
))
const activeMainNavIndex = computed(() => navItems.findIndex(item => item.id === sidebarActiveNav.value))
const remotePlaylistTracks = ref<LX.Music.MusicInfo[]>([])
const remotePlaylistDesc = ref('')
const remotePlaylistDescExpanded = ref(false)
const collectingRemotePlaylist = ref(false)
const remotePlaylistAuthor = ref('')
const remotePlaylistPlayCount = ref('')
const remotePlaylistPage = ref(1)
const remotePlaylistTotal = ref(0)
const remotePlaylistLimit = ref(100)

// Leaderboard state
const lbSource = ref<SourceId>((leaderboardSources.value[0] ?? 'wy'))
const lbBoards = ref<Array<{ id: string, name: string }>>([])
const boardDropOpen = ref(false)
const boardDropRef = ref<HTMLElement | null>(null)
const lbBoardId = ref('')
const lbTracks = ref<LX.Music.MusicInfo[]>([])
const lbLoading = ref(false)

// Downloads state
const downloadTasks = ref<LX.Download.ListItem[]>([])
const downloadFilter = ref<'all' | 'downloading' | 'done'>('all')
const downloadTabs = [
  { id: 'all', label: '全部' },
  { id: 'downloading', label: '下载中' },
  { id: 'done', label: '已完成' },
] as const

// Custom User API Sources
const sourceModalOpen = ref(false)
const userSources = ref<LX.UserApi.UserApiInfo[]>([])
const activeApiSource = ref('')

// Toast & Dialog
interface SystemDialogEntry {
  message: string
  showCancel?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  selection?: boolean
  resolve: (confirmed: boolean) => void
}
const systemDialogQueue = ref<SystemDialogEntry[]>([])
const activeSystemDialog = computed(() => systemDialogQueue.value[0] ?? null)

function resolveSystemDialog(confirmed: boolean) {
  const current = systemDialogQueue.value.shift()
  if (current) current.resolve(confirmed)
}

setDialogHandler(async(options) => new Promise<boolean>((resolve) => {
  systemDialogQueue.value.push({ ...options, resolve })
}))

const toastMsg = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
const dialogState = ref<{
  message: string
  showCancel?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  resolve: (val: boolean) => void
} | null>(null)

function showToast(msg: string) {
  toastMsg.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 2200)
}

function resolveDialog(ok: boolean) {
  const cur = dialogState.value
  dialogState.value = null
  if (cur) cur.resolve(ok)
}

// Computed helpers
const currentTrackObj = computed(() => playerState.value.track ? unwrapTrack(playerState.value.track) : null)
const currentTrackId = computed(() => currentTrackObj.value?.id ?? '')
const playerStatusText = computed(() => (livePlayerStatus.value ?? '').trim())
const isPlayerStatusError = computed(() => /出错|失败|错误|无效|不可用|不支持|无版权|超时|error|fail/i.test(playerStatusText.value))
const isPlayerStatusLoading = computed(() => Boolean(playerStatusText.value) && !isPlayerStatusError.value)
watch(playerStatusText, (msg, prev) => {
  if (msg && msg !== prev && isPlayerStatusError.value) {
    showToast(msg)
  }
})
const currentTrackLiked = computed(() => Boolean(currentTrackId.value && favoriteIds.value.has(currentTrackId.value)))
const currentTrackSourceIcon = computed(() => {
  const src = currentTrackObj.value?.source
  if (!src || src === 'local') return null
  const meta = getSourceMeta(src)
  return meta.iconSrc ? meta : null
})
const currentLyricText = computed(() => {
  const raw: unknown = playerState.value.lyric?.text
  if (!raw) return ''
  if (typeof raw === 'object' && raw !== null && 'text' in raw) {
    return String((raw as { text?: unknown }).text ?? '').trim()
  }
  const str = String(raw).trim()
  if (str.startsWith('{') && str.endsWith('}')) {
    try {
      const parsed = JSON.parse(str) as { text?: unknown }
      if (parsed && typeof parsed.text === 'string') return parsed.text.trim()
    } catch {}
  }
  return str
})

const playbarProgressPct = computed(() => playerState.value.duration > 0 ? Math.min(100, Math.max(0, (playerState.value.position / playerState.value.duration) * 100)) : 0)
const queueTotalCount = computed(() => queueData.value.playlist.length + queueData.value.later.length)
interface CustomPlaylistMeta {
  cover?: string
  desc?: string
}

const PLAYLIST_META_KEY = 'lx_ur_playlist_meta_v1'

function loadCustomPlaylistMeta(): Record<string, CustomPlaylistMeta> {
  try {
    const raw = localStorage.getItem(PLAYLIST_META_KEY)
    return raw ? (JSON.parse(raw) as Record<string, CustomPlaylistMeta>) : {}
  } catch {
    return {}
  }
}

const customPlaylistMeta = reactive<Record<string, CustomPlaylistMeta>>(loadCustomPlaylistMeta())
const editPlaylistMetaOpen = ref(false)
const editPlaylistForm = reactive({ name: '', cover: '', desc: '' })

function persistCustomPlaylistMeta() {
  try {
    localStorage.setItem(PLAYLIST_META_KEY, JSON.stringify(customPlaylistMeta))
  } catch {
    showToast('本地存储空间不足，建议改用图片链接或更小的封面图')
  }
}

const isCustomActivePlaylist = computed(() => activePlaylistId.value !== props.backend.library.defaultId && activePlaylistId.value !== props.backend.library.favoritesId)

const activePlaylistCover = computed(() => {
  const saved = customPlaylistMeta[activePlaylistId.value]?.cover?.trim()
  if (saved) return saved
  const firstWithPic = activePlaylistTracks.value.find((t: LX.Music.MusicInfo) => Boolean(t.meta?.picUrl))
  return firstWithPic?.meta?.picUrl ?? ''
})

const activePlaylistDesc = computed(() => {
  const saved = customPlaylistMeta[activePlaylistId.value]?.desc?.trim()
  if (saved) return saved
  if (activePlaylistId.value === props.backend.library.defaultId) return '默认试听与临时播放队列中的歌曲都会汇集在这里。'
  if (activePlaylistId.value === props.backend.library.favoritesId) return '所有点亮红心收藏的喜爱歌曲。'
  return '暂无歌单简介，点击右侧「编辑信息」可自定义封面和描述。'
})

function openEditPlaylistMetaModal() {
  if (!isCustomActivePlaylist.value) return
  const meta = customPlaylistMeta[activePlaylistId.value] ?? {}
  editPlaylistForm.name = activePlaylistName.value
  editPlaylistForm.cover = meta.cover ?? ''
  editPlaylistForm.desc = meta.desc ?? ''
  editPlaylistMetaOpen.value = true
}

function handleCoverFileUpload(e: Event) {
  const input = e.target as HTMLInputElement | null
  const file = input?.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      const size = 256
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      const minSide = Math.min(img.width, img.height)
      const sx = (img.width - minSide) / 2
      const sy = (img.height - minSide) / 2
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size)
      editPlaylistForm.cover = canvas.toDataURL('image/jpeg', 0.82)
    }
    img.src = String(reader.result ?? '')
  }
  reader.readAsDataURL(file)
  if (input) input.value = ''
}

async function saveEditPlaylistMeta() {
  const id = activePlaylistId.value
  const nextName = editPlaylistForm.name.trim()
  customPlaylistMeta[id] = {
    cover: editPlaylistForm.cover.trim(),
    desc: editPlaylistForm.desc.trim(),
  }
  persistCustomPlaylistMeta()

  if (nextName && nextName !== activePlaylistName.value) {
    const existing = playlists.value.find(p => p.id === id)
    if (existing) {
      try {
        const updated: LX.List.UserListInfo = { locationUpdateTime: null, ...rawClone(existing), name: nextName }
        await props.backend.library.updatePlaylists([updated])
        await refreshLibrary()
      } catch (err) {
        showToast(err instanceof Error ? err.message : '歌单改名失败')
      }
    }
  }
  editPlaylistMetaOpen.value = false
  showToast('已保存歌单信息')
}

const activePlaylistName = computed(() => playlists.value.find(p => p.id === activePlaylistId.value)?.name ?? '我的歌单')
const currentBoardName = computed(() => lbBoards.value.find(b => b.id === lbBoardId.value)?.name ?? '选择榜单')
const activeDownloadCount = computed(() => downloadTasks.value.filter(d => !d.isComplate).length)
const filteredDownloads = computed(() => {
  if (downloadFilter.value === 'downloading') return downloadTasks.value.filter(d => !d.isComplate)
  if (downloadFilter.value === 'done') return downloadTasks.value.filter(d => d.isComplate)
  return downloadTasks.value
})

// Data loaders
async function refreshLibrary() {
  playlists.value = props.backend.library.getPlaylists()
  for (const pl of playlists.value) {
    try {
      const tracks = await props.backend.library.getTracks(pl.id)
      playlistCounts[pl.id] = tracks.length
      if (pl.id === props.backend.library.favoritesId) {
        favoriteIds.value = new Set(tracks.map((t: LX.Music.MusicInfo) => t.id))
      }
      if (currentView.value === 'playlist' && activePlaylistId.value === pl.id) {
        activePlaylistTracks.value = tracks
      }
    } catch {}
  }
}

function refreshQueue() {
  queueData.value = props.backend.player.getQueue()
}

async function openPlaylist(id: string) {
  activePlaylistId.value = id
  currentView.value = 'playlist'
  playlistBatchMode.value = false
  playlistSelectedIds.value = []
  try {
    activePlaylistTracks.value = await props.backend.library.getTracks(id)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加载歌单失败')
  }
}

function switchView(id: ViewId) {
  currentView.value = id
  remotePlaylistDetail.value = null
  if (id === 'songlist' && !featuredLists.value.length) void loadFeaturedLists()
  if (id === 'leaderboard' && !lbBoards.value.length) void loadLeaderboardSource(lbSource.value)
  if (id === 'setting') void refreshUserSources()
}

async function loadHotSearch(src: SourceId = searchSource.value) {
  hotSearchLoading.value = true
  try {
    const list = await getHotSearchList(src)
    hotSearchWords.value = list.slice(0, 24)
  } catch {
    hotSearchWords.value = []
  } finally {
    hotSearchLoading.value = false
  }
}

async function fetchTipSuggestions(keyword: string) {
  const q = keyword.trim()
  if (!q) {
    tipSuggestions.value = []
    tipListOpen.value = false
    tipActiveIndex.value = -1
    return
  }
  const sdk = musicSdk as unknown as Record<string, { tipSearch?: { search?: (str: string) => Promise<string[]> } }>
  const candidates: string[] = searchSource.value === 'all'
    ? ['tx', 'kw', 'wy']
    : [searchSource.value, 'kw', 'tx']
  for (const src of candidates) {
    const fn = sdk[src]?.tipSearch?.search
    if (!fn) continue
    try {
      const list = await fn.call(sdk[src].tipSearch, q)
      if (searchQuery.value.trim() !== q) return
      if (Array.isArray(list) && list.length) {
        tipSuggestions.value = list.slice(0, 10)
        tipActiveIndex.value = -1
        tipListOpen.value = true
        return
      }
    } catch {}
  }
  if (searchQuery.value.trim() === q) {
    tipSuggestions.value = []
    tipListOpen.value = false
  }
}

function onSearchInput() {
  if (tipSearchTimer !== null) {
    clearTimeout(tipSearchTimer)
    tipSearchTimer = null
  }
  const q = searchQuery.value.trim()
  if (!q) {
    tipSuggestions.value = []
    tipListOpen.value = false
    tipActiveIndex.value = -1
    return
  }
  tipSearchTimer = setTimeout(() => {
    tipSearchTimer = null
    void fetchTipSuggestions(searchQuery.value)
  }, 220)
}

function onSearchFocus() {
  if (searchQuery.value.trim() && tipSuggestions.value.length) {
    tipListOpen.value = true
  } else if (searchQuery.value.trim()) {
    void fetchTipSuggestions(searchQuery.value)
  }
}

function onSearchBlur() {
  tipListOpen.value = false
  tipActiveIndex.value = -1
}

function moveTipSelection(delta: number) {
  if (!tipListOpen.value || !tipSuggestions.value.length) return
  const len = tipSuggestions.value.length
  tipActiveIndex.value = (tipActiveIndex.value + delta + len) % len
}

function onSearchEnter() {
  if (tipListOpen.value && tipActiveIndex.value >= 0 && tipSuggestions.value[tipActiveIndex.value]) {
    selectSearchSuggestion(tipSuggestions.value[tipActiveIndex.value])
    return
  }
  tipListOpen.value = false
  void runSearch(1)
}

function selectSearchSuggestion(word: string) {
  searchQuery.value = word
  tipListOpen.value = false
  tipActiveIndex.value = -1
  void runSearch(1)
}

function triggerQuickSearch(word: string) {
  searchQuery.value = word
  tipListOpen.value = false
  void runSearch(1)
}

function removeSingleSearchHistory(idx: number) {
  removeHistoryWord(idx)
}

function clearAllSearchHistory() {
  clearHistoryList('')
}

async function runSearch(page = 1) {
  const q = searchQuery.value.trim()
  if (!q) return
  tipListOpen.value = false
  hasSearched.value = true
  currentView.value = 'search'
  remotePlaylistDetail.value = null
  searchPage.value = page
  searchLoading.value = true
  cancelBatchSelect()
  void addHistoryWord(q)
  try {
    if (searchType.value === 'music') {
      const res = await props.backend.catalog.searchTracks(q, searchSource.value, page)
      searchTracks.value = res.items
      searchTotal.value = res.total
      searchLimit.value = res.limit || Math.max(1, res.items.length)
    } else {
      const res = await props.backend.catalog.searchPlaylists(q, searchSource.value, page)
      searchPlaylists.value = res.items
      searchTotal.value = res.total
      searchLimit.value = res.limit || Math.max(1, res.items.length)
    }
  } catch (err) {
    showToast(err instanceof Error ? err.message : '搜索失败')
  } finally {
    searchLoading.value = false
  }
}

function clearSearch() {
  searchQuery.value = ''
  hasSearched.value = false
  tipSuggestions.value = []
  tipListOpen.value = false
  tipActiveIndex.value = -1
  searchTracks.value = []
  searchPlaylists.value = []
  searchTotal.value = 0
  cancelBatchSelect()
}

function onSearchSourceChange(id: SourceId) {
  searchSource.value = id
  void loadHotSearch(id)
  if (hasSearched.value && searchQuery.value.trim()) void runSearch(1)
}

function switchSearchType(type: 'music' | 'songlist') {
  searchType.value = type
  cancelBatchSelect()
  const allowed = type === 'music' ? trackSearchSources.value : playlistSearchSources.value
  if (!allowed.includes(searchSource.value)) searchSource.value = allowed[0] ?? 'all'
  if (searchQuery.value.trim()) void runSearch(1)
}

function toggleBatchId(id: string) {
  if (selectedSongIds.value.includes(id)) {
    selectedSongIds.value = selectedSongIds.value.filter(x => x !== id)
  } else {
    selectedSongIds.value = [...selectedSongIds.value, id]
  }
}

function cancelBatchSelect() {
  batchSelectMode.value = false
  selectedSongIds.value = []
}

function enterSearchBatchMode(songId: string) {
  batchSelectMode.value = true
  selectedSongIds.value = [songId]
}

function setSearchSelectedIds(ids: string[]) {
  batchSelectMode.value = true
  selectedSongIds.value = ids
}

function selectAllSearchTracks() {
  if (!searchTracks.value.length) return
  batchSelectMode.value = true
  selectedSongIds.value = searchTracks.value.map(t => t.id)
}

function toggleSelectAllSearchTracks() {
  if (selectedSongIds.value.length === searchTracks.value.length) {
    selectedSongIds.value = []
  } else {
    selectedSongIds.value = searchTracks.value.map((t: LX.Music.MusicInfo) => t.id)
  }
}

function getPickedSearchTracks(): LX.Music.MusicInfo[] {
  return searchTracks.value.filter((s: LX.Music.MusicInfo) => selectedSongIds.value.includes(s.id))
}

async function batchFavoriteFromSearch() {
  const picked = rawClone(getPickedSearchTracks())
  if (!picked.length) return
  const favId = props.backend.library.favoritesId
  try {
    const existing = await props.backend.library.getTracks(favId)
    const existingSet = new Set(existing.map((t: LX.Music.MusicInfo) => t.id))
    const newTracks = picked.filter((t: LX.Music.MusicInfo) => !existingSet.has(t.id))
    const dupCount = picked.length - newTracks.length
    cancelBatchSelect()
    if (!newTracks.length) {
      showToast(`所选 ${picked.length} 首歌曲均已在「我的收藏」中`)
      return
    }
    await props.backend.library.addTracks(favId, newTracks)
    const nextFav = new Set(favoriteIds.value)
    for (const t of newTracks) nextFav.add(t.id)
    favoriteIds.value = nextFav
    void refreshLibrary()
    showToast(dupCount > 0 ? `已收藏 ${newTracks.length} 首歌曲，跳过 ${dupCount} 首已收藏歌曲` : `已收藏 ${newTracks.length} 首歌曲`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '批量收藏失败')
  }
}

function openSearchBatchAddToPlaylistModal() {
  const picked = getPickedSearchTracks()
  if (!picked.length) return
  const plainList = rawClone(picked)
  addToPlaylistTrack.value = plainList[0]
  addToPlaylistBatchTracks.value = plainList
  addToPlaylistExistingIds.value = new Set()
  quickNewPlaylistName.value = ''
  if (plainList.length === 1) {
    void detectExistingPlaylistsForTrack(plainList[0].id)
  }
}

function batchPlayLaterFromSearch() {
  const picked = getPickedSearchTracks()
  if (!picked.length) return
  for (const song of picked) {
    props.backend.player.enqueue(rawClone(song), false)
  }
  refreshQueue()
  cancelBatchSelect()
  showToast(`已将 ${picked.length} 首歌曲加入稍后播放`)
}

function openSearchBatchDownloadModal() {
  const picked = getPickedSearchTracks().filter((s): s is LX.Music.MusicInfoOnline => s.source !== 'local')
  if (!picked.length) {
    showToast('所选歌曲均为本地文件，无需下载')
    return
  }
  const plainList = rawClone(picked)
  downloadPickerBatchTracks.value = plainList
  downloadPickerTrack.value = plainList[0]
}

async function loadFeaturedTags(src: LX.OnlineSource) {
  featuredTagsLoading.value = true
  try {
    const info = await props.backend.catalog.playlistTags(src)
    featuredHotTags.value = info?.hotTag ?? []
    featuredTagGroups.value = (info?.tags ?? []).filter((g: FeaturedTagGroup) => Array.isArray(g.list) && g.list.length > 0)
  } catch {
    featuredHotTags.value = []
    featuredTagGroups.value = []
  } finally {
    featuredTagsLoading.value = false
  }
}

async function loadFeaturedLists(page = 1) {
  const src = featuredSource.value as LX.OnlineSource
  featuredSorts.value = props.backend.catalog.playlistSorts(src)
  if (!featuredSortId.value || !featuredSorts.value.some(s => s.id === featuredSortId.value)) {
    featuredSortId.value = featuredSorts.value[0]?.id ?? ''
  }
  if (!featuredTagGroups.value.length && !featuredHotTags.value.length && !featuredTagsLoading.value) {
    void loadFeaturedTags(src)
  }
  featuredPage.value = page
  featuredLoading.value = true
  try {
    const res = await props.backend.catalog.featuredPlaylists(src, featuredTagId.value, featuredSortId.value, page)
    featuredLists.value = res.items
    featuredTotal.value = res.total
    featuredLimit.value = res.limit || Math.max(1, res.items.length)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加载歌单失败')
  } finally {
    featuredLoading.value = false
  }
}

function onFeaturedSourceChange(id: SourceId) {
  featuredSource.value = id
  featuredSortId.value = ''
  featuredTagId.value = ''
  featuredTagName.value = '全部分类'
  featuredHotTags.value = []
  featuredTagGroups.value = []
  tagDropOpen.value = false
  void loadFeaturedTags(id as LX.OnlineSource)
  void loadFeaturedLists(1)
}

function selectFeaturedSort(id: string) {
  featuredSortId.value = id
  void loadFeaturedLists(1)
}

function selectFeaturedTag(id: string, name: string) {
  featuredTagId.value = id
  featuredTagName.value = name
  tagDropOpen.value = false
  void loadFeaturedLists(1)
}

function handleFeaturedPageChange(page: number) {
  void loadFeaturedLists(page)
}

async function loadRemotePlaylistPage(pl: RemotePlaylist, page: number) {
  remotePlaylistPage.value = page
  try {
    const detail = await props.backend.catalog.playlistTracks(pl.id, pl.source, page)
    remotePlaylistTracks.value = detail.list
    remotePlaylistTotal.value = detail.total || detail.list.length
    remotePlaylistLimit.value = detail.limit || Math.max(1, detail.list.length)
    const info = detail.info
    if (info?.desc) remotePlaylistDesc.value = String(info.desc).trim()
    if (info?.author) remotePlaylistAuthor.value = String(info.author).trim()
    if (info?.play_count) remotePlaylistPlayCount.value = String(info.play_count).trim()
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加载歌单详情失败')
  }
}

function openPlaylistLinkModal() {
  playlistLinkSource.value = featuredSource.value
  playlistLinkInput.value = ''
  playlistLinkModalOpen.value = true
}

function handlePlaylistLinkSourceChange(id: SourceId) {
  playlistLinkSource.value = id
}

function autoDetectPlaylistSource() {
  const text = playlistLinkInput.value.toLowerCase()
  if (text.includes('163.com') || text.includes('163cn.tv')) playlistLinkSource.value = 'wy'
  else if (text.includes('qq.com')) playlistLinkSource.value = 'tx'
  else if (text.includes('kugou.com')) playlistLinkSource.value = 'kg'
  else if (text.includes('kuwo.cn')) playlistLinkSource.value = 'kw'
  else if (text.includes('migu.cn')) playlistLinkSource.value = 'mg'
}

async function submitOpenPlaylistLink() {
  const raw = playlistLinkInput.value.trim()
  if (!raw) {
    showToast('请输入歌单链接或 ID')
    return
  }
  autoDetectPlaylistSource()
  const src = playlistLinkSource.value as LX.OnlineSource
  playlistLinkLoading.value = true
  try {
    const detail = await props.backend.catalog.playlistTracks(raw, src, 1)
    const info = detail.info
    const synthetic: RemotePlaylist = {
      id: raw,
      source: src,
      name: info?.name ? String(info.name) : `歌单 (${raw})`,
      img: info?.img ? String(info.img) : '',
      author: info?.author ? String(info.author) : '',
      desc: info?.desc ? String(info.desc) : '',
      play_count: info?.play_count ? String(info.play_count) : '',
      total: String(detail.total || detail.list.length),
    }
    playlistLinkModalOpen.value = false
    remotePlaylistReturnView.value = 'songlist'
    currentView.value = 'songlist'
    remotePlaylistDetail.value = synthetic
    remotePlaylistTracks.value = detail.list
    remotePlaylistDesc.value = (synthetic.desc ?? '').trim()
    remotePlaylistDescExpanded.value = false
    remotePlaylistAuthor.value = synthetic.author
    remotePlaylistPlayCount.value = synthetic.play_count
    remotePlaylistPage.value = 1
    remotePlaylistTotal.value = detail.total || detail.list.length
    remotePlaylistLimit.value = detail.limit || Math.max(1, detail.list.length)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '解析歌单链接失败，请检查链接或切换对应音源')
  } finally {
    playlistLinkLoading.value = false
  }
}

function closeRemotePlaylistDetail() {
  remotePlaylistDetail.value = null
  currentView.value = remotePlaylistReturnView.value
}

async function openRemotePlaylist(pl: RemotePlaylist) {
  remotePlaylistReturnView.value = currentView.value === 'search' ? 'search' : 'songlist'
  currentView.value = 'songlist'
  remotePlaylistDetail.value = pl
  remotePlaylistTracks.value = []
  remotePlaylistDesc.value = (pl.desc ?? '').trim()
  remotePlaylistDescExpanded.value = false
  remotePlaylistAuthor.value = (pl.author ?? '').trim()
  remotePlaylistPlayCount.value = (pl.play_count ?? '').trim()
  remotePlaylistTotal.value = 0
  await loadRemotePlaylistPage(pl, 1)
}

function handleRemotePlaylistPageChange(page: number) {
  if (!remotePlaylistDetail.value) return
  void loadRemotePlaylistPage(remotePlaylistDetail.value, page)
}

async function loadLeaderboardSource(src: SourceId) {
  lbSource.value = src
  lbLoading.value = true
  try {
    const data = await props.backend.catalog.leaderboards(src as LX.OnlineSource)
    lbBoards.value = data.list
    lbBoardId.value = data.list[0]?.id ?? ''
    if (lbBoardId.value) await loadLeaderboardTracks(lbBoardId.value)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加载排行榜失败')
  } finally {
    lbLoading.value = false
  }
}

async function loadLeaderboardTracks(boardId: string) {
  lbLoading.value = true
  try {
    const res = await props.backend.catalog.leaderboardTracks(boardId, 1)
    lbTracks.value = res.list
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加载榜单歌曲失败')
  } finally {
    lbLoading.value = false
  }
}

function onLeaderboardSourceChange(id: SourceId) {
  void loadLeaderboardSource(id)
}

function selectBoard(id: string) {
  boardDropOpen.value = false
  lbBoardId.value = id
  void loadLeaderboardTracks(id)
}

// Playback actions
async function playSingleTrack(song: LX.Music.MusicInfo) {
  await playSearchTrack(song)
}

async function playSearchTrack(song: LX.Music.MusicInfo) {
  const plain = rawClone(song)
  const defaultId = props.backend.library.defaultId
  try {
    const existing = await props.backend.library.getTracks(defaultId)
    let idx = existing.findIndex((t: LX.Music.MusicInfo) => t.id === plain.id)
    if (idx < 0) {
      await props.backend.library.addTracks(defaultId, [plain])
      const updated = await props.backend.library.getTracks(defaultId)
      idx = updated.findIndex((t: LX.Music.MusicInfo) => t.id === plain.id)
      void refreshLibrary()
    }
    if (idx >= 0) {
      await props.backend.player.playPlaylist(defaultId, idx)
    } else {
      await props.backend.player.playTrack(plain)
    }
    refreshQueue()
  } catch (err) {
    showToast(err instanceof Error ? err.message : '播放失败')
  }
}

async function collectRemotePlaylistToMyLists() {
  const detail = remotePlaylistDetail.value
  if (!detail || collectingRemotePlaylist.value) return
  collectingRemotePlaylist.value = true
  try {
    const allTracks: LX.Music.MusicInfo[] = []
    const seen = new Set<string>()
    const appendTracks = (list: LX.Music.MusicInfo[]) => {
      for (const item of list) {
        if (!seen.has(item.id)) {
          seen.add(item.id)
          allTracks.push(rawClone(item))
        }
      }
    }

    const total = remotePlaylistTotal.value || remotePlaylistTracks.value.length
    const limit = Math.max(1, remotePlaylistLimit.value || remotePlaylistTracks.value.length || 30)
    const maxPages = Math.min(20, Math.max(1, Math.ceil(total / limit)))

    if (maxPages <= 1 && remotePlaylistTracks.value.length) {
      appendTracks(remotePlaylistTracks.value)
    } else {
      for (let page = 1; page <= maxPages; page++) {
        if (page === remotePlaylistPage.value && remotePlaylistTracks.value.length) {
          appendTracks(remotePlaylistTracks.value)
          continue
        }
        try {
          const res = await props.backend.catalog.playlistTracks(detail.id, detail.source, page)
          if (!res.list.length) break
          appendTracks(res.list)
          if (allTracks.length >= (res.total || total)) break
        } catch {
          break
        }
      }
    }

    if (!allTracks.length) {
      showToast('该歌单暂无可加入的歌曲')
      return
    }

    const newId = await props.backend.library.createPlaylist(detail.name)
    if (detail.img || remotePlaylistDesc.value) {
      customPlaylistMeta[newId] = {
        cover: detail.img || '',
        desc: remotePlaylistDesc.value || '',
      }
      persistCustomPlaylistMeta()
    }
    await props.backend.library.addTracks(newId, allTracks)
    await refreshLibrary()
    showToast(`已将「${detail.name}」加入我的歌单（共 ${allTracks.length} 首）`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加入我的歌单失败')
  } finally {
    collectingRemotePlaylist.value = false
  }
}

function rawClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function formatPureCount(total: string | number | undefined): string {
  if (total == null) return ''
  return String(total).replace(/首歌?$/u, '').trim()
}

const DEFAULT_FONT_STACK = "'LXPoppins', 'Poppins', 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif"

function applyUiFont(fontName: string | undefined) {
  const clean = (fontName ?? '').trim().replace(/^["']|["']$/g, '')
  const stack = clean ? `"${clean}", ${DEFAULT_FONT_STACK}` : DEFAULT_FONT_STACK
  if (clean) {
    document.documentElement.style.setProperty('--ur-font-family', stack)
  } else {
    document.documentElement.style.removeProperty('--ur-font-family')
  }
  document.documentElement.style.fontFamily = stack
  document.body.style.fontFamily = stack
}

function handleSettingsUpdated(patch: Partial<LX.AppSetting>) {
  if ('player.audioVisualization' in patch) audioVisualization.value = Boolean(patch['player.audioVisualization'])
  if ('download.enable' in patch) downloadEnabled.value = Boolean(patch['download.enable'])
  if ('common.font' in patch) applyUiFont(String(patch['common.font'] ?? ''))
}

function handleSearchPageChange(page: number) {
  void runSearch(page)
}

function handlePlaylistTrackPlay(_song: LX.Music.MusicInfo, idx: number) {
  void playPlaylistAt(idx)
}

function handleSeek(sec: number) {
  props.backend.player.seek(sec)
}

function handleSetVolume(val: number) {
  const level = Math.min(1, Math.max(0, val))
  props.backend.player.setVolume(level)
  if (playerState.value.muted && level > 0) props.backend.player.setMuted(false)
}

function handleSoundEffectActive(v: boolean) {
  soundEffectActive.value = v
}

function handleRemoveLater(idx: number) {
  props.backend.player.removeQueued(idx)
  refreshQueue()
}

async function playPlaylistAt(index: number) {
  try {
    await props.backend.player.playPlaylist(activePlaylistId.value, index)
    refreshQueue()
  } catch (err) {
    showToast(err instanceof Error ? err.message : '播放失败')
  }
}

async function playTrackBatch(tracks: LX.Music.MusicInfo[], label: string) {
  if (!tracks.length) return
  const onlineTracks = rawClone(tracks).filter((t): t is LX.Music.MusicInfoOnline => t.source !== 'local')
  try {
    if (onlineTracks.length) {
      await setTempList(`temp_${Date.now()}`, onlineTracks)
      await props.backend.player.playPlaylist(LIST_IDS.TEMP, 0)
    } else {
      await props.backend.player.playTrack(rawClone(tracks[0]))
    }
    refreshQueue()
    showToast(`已开始播放「${label}」`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '播放失败')
  }
}

async function playQueueIndex(index: number) {
  const listId = playerState.value.playlistId
  if (!listId) return
  try {
    await props.backend.player.playPlaylist(listId, index)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '切歌失败')
  }
}

async function removeTrackFromActivePlaylist(song: LX.Music.MusicInfo) {
  const listId = activePlaylistId.value
  if (!listId) return
  try {
    await props.backend.library.removeTracks(listId, [song.id])
    activePlaylistTracks.value = activePlaylistTracks.value.filter((t: LX.Music.MusicInfo) => t.id !== song.id)
    void refreshLibrary()
    showToast(`已从当前歌单移除「${song.name}」`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '移除歌曲失败')
  }
}

async function confirmDeleteActivePlaylist() {
  if (!isCustomActivePlaylist.value) return
  const id = activePlaylistId.value
  const name = activePlaylistName.value
  const confirmed = await new Promise<boolean>((resolve) => {
    dialogState.value = {
      message: `确定删除自定义歌单「${name}」吗？删除后歌单内的曲目列表将被清除。`,
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      showCancel: true,
      resolve,
    }
  })
  if (!confirmed) return
  try {
    await props.backend.library.removePlaylists([id])
    if (id in customPlaylistMeta) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete customPlaylistMeta[id]
      persistCustomPlaylistMeta()
    }
    await refreshLibrary()
    await openPlaylist(props.backend.library.defaultId)
    showToast(`已删除歌单「${name}」`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '删除歌单失败')
  }
}

function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  const units = ['B', 'KB', 'MB', 'GB']
  let idx = 0
  let v = bytes
  while (v >= 1024 && idx < units.length - 1) {
    v /= 1024
    idx++
  }
  return `${v.toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`
}

function formatDownloadMeta(task: LX.Download.ListItem): string {
  const parts: string[] = [`${Math.round(task.progress)}%`]
  const fmt = task.metadata.ext ? task.metadata.ext.toUpperCase() : task.metadata.quality.toUpperCase()
  if (fmt) parts.push(fmt)
  const sizeStr = formatFileSize(task.total)
  if (sizeStr) parts.push(sizeStr)
  if (!task.isComplate && task.speed) parts.push(task.speed)
  return parts.join(' · ')
}

function playDownloadedTask(task: LX.Download.ListItem) {
  void props.backend.player.playTrack(rawClone(task))
}

function locateDownloadedFile(task: LX.Download.ListItem) {
  const filePath = task.metadata.filePath
  if (!filePath) {
    showToast('未找到本地文件路径')
    return
  }
  void openDirInExplorer(filePath)
}

const removeDownloadTarget = ref<LX.Download.ListItem | null>(null)
const removeDownloadDeleteFile = ref(false)

function openRemoveDownloadModal(task: LX.Download.ListItem) {
  removeDownloadTarget.value = task
  removeDownloadDeleteFile.value = false
}

function closeRemoveDownloadModal() {
  removeDownloadTarget.value = null
  removeDownloadDeleteFile.value = false
}

async function confirmRemoveDownloadTask() {
  const target = removeDownloadTarget.value
  const shouldDeleteFile = removeDownloadDeleteFile.value
  if (!target) return
  closeRemoveDownloadModal()
  try {
    await props.backend.downloads.remove([target.id])
    let fileDeleted = false
    if (shouldDeleteFile && target.metadata.filePath) {
      try {
        if (existsSync(target.metadata.filePath)) {
          unlinkSync(target.metadata.filePath)
          fileDeleted = true
        }
      } catch {}
    }
    downloadTasks.value = await props.backend.downloads.list()
    showToast(fileDeleted ? '已移除任务并删除本地文件' : '已移除下载任务')
  } catch (err) {
    showToast(err instanceof Error ? err.message : '移除下载任务失败')
  }
}

const hasResumableDownloads = computed(() => downloadTasks.value.some((t: LX.Download.ListItem) => !t.isComplate && t.status !== 'run'))
const hasCompletedDownloads = computed(() => downloadTasks.value.some((t: LX.Download.ListItem) => t.isComplate))

async function pauseAllDownloads() {
  const ids = downloadTasks.value.filter(t => !t.isComplate && t.status === 'run').map(t => t.id)
  if (ids.length) await props.backend.downloads.pause(ids)
}

async function resumeAllDownloads() {
  const ids = downloadTasks.value.filter(t => !t.isComplate && t.status !== 'run').map(t => t.id)
  if (ids.length) await props.backend.downloads.resume(ids)
}

async function clearCompletedDownloads() {
  const ids = downloadTasks.value.filter(t => t.isComplate).map(t => t.id)
  if (ids.length) {
    await props.backend.downloads.remove(ids)
    showToast(`已清除 ${ids.length} 条已完成记录`)
  }
}

function playTrackLater(song: LX.Music.MusicInfo) {
  const plain = rawClone(song)
  try {
    props.backend.player.enqueue(plain, false)
    refreshQueue()
    showToast(`已加入稍后播放：${plain.name}`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加入稍后播放失败')
  }
}

function batchPlayLaterFromPlaylist() {
  const picked = activePlaylistTracks.value.filter((t: LX.Music.MusicInfo) => playlistSelectedIds.value.includes(t.id))
  if (!picked.length) return
  for (const song of picked) {
    props.backend.player.enqueue(rawClone(song), false)
  }
  refreshQueue()
  playlistSelectedIds.value = []
  playlistBatchMode.value = false
  showToast(`已将 ${picked.length} 首歌曲加入稍后播放`)
}

async function detectExistingPlaylistsForTrack(trackId: string) {
  const found = new Set<string>()
  for (const pl of playlists.value) {
    try {
      const list = await props.backend.library.getTracks(pl.id)
      if (list.some((t: LX.Music.MusicInfo) => t.id === trackId)) found.add(pl.id)
    } catch {}
  }
  if (addToPlaylistTrack.value?.id === trackId) {
    addToPlaylistExistingIds.value = found
  }
}

function openAddToPlaylistModal(song: LX.Music.MusicInfo) {
  const plain = rawClone(song)
  addToPlaylistTrack.value = plain
  addToPlaylistBatchTracks.value = [plain]
  addToPlaylistExistingIds.value = new Set()
  quickNewPlaylistName.value = ''
  void detectExistingPlaylistsForTrack(plain.id)
}

function openBatchAddToPlaylistModal() {
  const picked = activePlaylistTracks.value.filter((t: LX.Music.MusicInfo) => playlistSelectedIds.value.includes(t.id))
  if (!picked.length) return
  const plainList = rawClone(picked)
  addToPlaylistTrack.value = plainList[0]
  addToPlaylistBatchTracks.value = plainList
  addToPlaylistExistingIds.value = new Set()
  quickNewPlaylistName.value = ''
  if (plainList.length === 1) {
    void detectExistingPlaylistsForTrack(plainList[0].id)
  }
}

function closeAddToPlaylistModal() {
  addToPlaylistTrack.value = null
  addToPlaylistBatchTracks.value = []
  addToPlaylistExistingIds.value = new Set()
  quickNewPlaylistName.value = ''
}

async function commitAddTrackToPlaylist(listId: string, listName: string) {
  if (!addToPlaylistBatchTracks.value.length) return
  const tracks = rawClone(addToPlaylistBatchTracks.value)
  try {
    const existing = await props.backend.library.getTracks(listId)
    const existingSet = new Set(existing.map((t: LX.Music.MusicInfo) => t.id))
    const newTracks = tracks.filter((t: LX.Music.MusicInfo) => !existingSet.has(t.id))
    const dupCount = tracks.length - newTracks.length

    if (!newTracks.length) {
      closeAddToPlaylistModal()
      showToast(tracks.length === 1 ? `「${tracks[0].name}」已在「${listName}」中` : `所选 ${tracks.length} 首歌曲均已在「${listName}」中`)
      return
    }

    await props.backend.library.addTracks(listId, newTracks)
    closeAddToPlaylistModal()
    if (batchSelectMode.value) cancelBatchSelect()
    if (playlistBatchMode.value) {
      playlistSelectedIds.value = []
      playlistBatchMode.value = false
    }
    void refreshLibrary()
    if (dupCount > 0) {
      showToast(`已加入 ${newTracks.length} 首到「${listName}」，跳过 ${dupCount} 首已存在歌曲`)
    } else {
      showToast(newTracks.length > 1 ? `已将 ${newTracks.length} 首歌曲加入「${listName}」` : `已将「${newTracks[0].name}」加入「${listName}」`)
    }
  } catch (err) {
    showToast(err instanceof Error ? err.message : '加入歌单失败')
  }
}

async function createAndAddTrackToPlaylist() {
  const name = quickNewPlaylistName.value.trim()
  if (!name || !addToPlaylistBatchTracks.value.length) return
  const tracks = rawClone(addToPlaylistBatchTracks.value)
  try {
    const id = await props.backend.library.createPlaylist(name)
    await props.backend.library.addTracks(id, tracks)
    closeAddToPlaylistModal()
    if (batchSelectMode.value) cancelBatchSelect()
    if (playlistBatchMode.value) {
      playlistSelectedIds.value = []
      playlistBatchMode.value = false
    }
    await refreshLibrary()
    showToast(tracks.length > 1 ? `已创建「${name}」并加入 ${tracks.length} 首歌曲` : `已创建「${name}」并加入「${tracks[0].name}」`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '创建并加入失败')
  }
}

function enterPlaylistBatchMode(songId: string) {
  playlistBatchMode.value = true
  playlistSelectedIds.value = [songId]
}

function setPlaylistSelectedIds(ids: string[]) {
  playlistBatchMode.value = true
  playlistSelectedIds.value = ids
}

function selectAllPlaylistTracks() {
  if (!activePlaylistTracks.value.length) return
  playlistBatchMode.value = true
  playlistSelectedIds.value = activePlaylistTracks.value.map(t => t.id)
}

function cancelPlaylistBatchMode() {
  playlistBatchMode.value = false
  playlistSelectedIds.value = []
}

function togglePlaylistSelectedId(id: string) {
  const idx = playlistSelectedIds.value.indexOf(id)
  if (idx >= 0) playlistSelectedIds.value.splice(idx, 1)
  else playlistSelectedIds.value.push(id)
}

function toggleSelectAllPlaylistTracks() {
  if (playlistSelectedIds.value.length === activePlaylistTracks.value.length) {
    playlistSelectedIds.value = []
  } else {
    playlistSelectedIds.value = activePlaylistTracks.value.map((t: LX.Music.MusicInfo) => t.id)
  }
}

async function moveTracksToIndex(ids: string[], targetIndex: number) {
  const listId = activePlaylistId.value
  if (!listId || !ids.length) return
  const maxIdx = Math.max(0, activePlaylistTracks.value.length - 1)
  const clamped = Math.min(maxIdx, Math.max(0, targetIndex))
  try {
    await updateListMusicsPosition({ listId, position: clamped, ids })
    activePlaylistTracks.value = await props.backend.library.getTracks(listId)
    showToast(`已移动到第 ${clamped + 1} 位`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '移动位置失败')
  }
}

async function handleTrackReorder(fromIndex: number, toIndex: number) {
  const listId = activePlaylistId.value
  const list = activePlaylistTracks.value
  if (!listId || fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= list.length || toIndex >= list.length) return
  const moved = list[fromIndex]
  const next = [...list]
  next.splice(fromIndex, 1)
  next.splice(toIndex, 0, moved)
  activePlaylistTracks.value = next
  try {
    await updateListMusicsPosition({ listId, position: toIndex, ids: [moved.id] })
  } catch (err) {
    activePlaylistTracks.value = await props.backend.library.getTracks(listId)
    showToast(err instanceof Error ? err.message : '拖动排序失败')
  }
}

function openBatchMovePositionModal() {
  if (!playlistSelectedIds.value.length) return
  movePosIds.value = [...playlistSelectedIds.value]
  movePosLabel.value = ''
  movePosTargetInput.value = '1'
  movePosModalOpen.value = true
}

async function submitMovePosition() {
  const num = parseInt(movePosTargetInput.value, 10)
  if (!Number.isFinite(num) || num < 1 || num > activePlaylistTracks.value.length) {
    showToast(`请输入 1 ～ ${activePlaylistTracks.value.length} 之间的数字`)
    return
  }
  const ids = [...movePosIds.value]
  movePosModalOpen.value = false
  await moveTracksToIndex(ids, num - 1)
}

async function confirmBatchRemoveFromPlaylist() {
  const listId = activePlaylistId.value
  const ids = [...playlistSelectedIds.value]
  if (!listId || !ids.length) return
  const confirmed = await new Promise<boolean>((resolve) => {
    dialogState.value = {
      message: `确定从当前歌单移除已选的 ${ids.length} 首歌曲吗？`,
      confirmButtonText: '移除',
      cancelButtonText: '取消',
      showCancel: true,
      resolve,
    }
  })
  if (!confirmed) return
  try {
    await props.backend.library.removeTracks(listId, ids)
    const idSet = new Set(ids)
    activePlaylistTracks.value = activePlaylistTracks.value.filter((t: LX.Music.MusicInfo) => !idSet.has(t.id))
    playlistSelectedIds.value = []
    playlistBatchMode.value = false
    void refreshLibrary()
    showToast(`已移除 ${ids.length} 首歌曲`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '批量移除失败')
  }
}

async function toggleFavoriteTrack(song: LX.Music.MusicInfo) {
  const favId = props.backend.library.favoritesId
  const plainSong = rawClone(song)
  try {
    if (favoriteIds.value.has(plainSong.id)) {
      await props.backend.library.removeTracks(favId, [plainSong.id])
      const next = new Set(favoriteIds.value)
      next.delete(plainSong.id)
      favoriteIds.value = next
      showToast('已取消喜欢')
    } else {
      await props.backend.library.addTracks(favId, [plainSong])
      const next = new Set(favoriteIds.value)
      next.add(plainSong.id)
      favoriteIds.value = next
      showToast(`已喜欢「${plainSong.name}」`)
    }
    void refreshLibrary()
  } catch (err) {
    showToast(err instanceof Error ? err.message : '操作失败')
  }
}

function toggleCurrentTrackLike() {
  if (currentTrackObj.value) void toggleFavoriteTrack(currentTrackObj.value)
}

function closeDownloadPicker() {
  downloadPickerTrack.value = null
  downloadPickerBatchTracks.value = []
}

function downloadTrack(song: LX.Music.MusicInfo) {
  if (song.source === 'local') {
    showToast('本地歌曲无需下载')
    return
  }
  const plain = rawClone(song)
  downloadPickerBatchTracks.value = [plain]
  downloadPickerTrack.value = plain
}

async function confirmDownloadQuality(type: LX.Quality, label: string) {
  const targets = downloadPickerBatchTracks.value.length
    ? rawClone(downloadPickerBatchTracks.value)
    : (downloadPickerTrack.value ? [rawClone(downloadPickerTrack.value)] : [])
  if (!targets.length) return
  closeDownloadPicker()
  try {
    if (!downloadEnabled.value) {
      downloadEnabled.value = true
      await props.backend.desktop.updateSettings({ 'download.enable': true })
    }
    const beforeList = await props.backend.downloads.list()
    const beforeCount = beforeList.length
    await props.backend.downloads.enqueue(targets, type)
    const afterList = await props.backend.downloads.list()
    downloadTasks.value = afterList
    if (batchSelectMode.value) cancelBatchSelect()
    const addedCount = Math.max(0, afterList.length - beforeCount)
    if (addedCount === 0) {
      showToast(targets.length > 1 ? '所选歌曲均已在下载列表中' : `「${targets[0].name}」已在下载列表中`)
    } else if (targets.length > 1 && addedCount < targets.length) {
      showToast(`已加入 ${addedCount} 首到下载队列，跳过 ${targets.length - addedCount} 首已存在任务`)
    } else {
      showToast(
        targets.length > 1
          ? `已将 ${addedCount} 首歌曲加入下载队列 (${label})`
          : `已加入下载队列：${targets[0].name} (${label})`,
      )
    }
  } catch (err) {
    showToast(err instanceof Error ? err.message : '添加下载失败')
  }
}

function cyclePlayMode() {
  playMode.value = (playMode.value + 1) % 3
  const methods: Array<LX.AppSetting['player.togglePlayMethod']> = ['listLoop', 'random', 'singleLoop']
  const names = ['列表循环', '随机播放', '单曲循环']
  void props.backend.desktop.updateSettings({ 'player.togglePlayMethod': methods[playMode.value] })
  showToast(`播放模式：${names[playMode.value]}`)
}

function toggleMute() {
  props.backend.player.setMuted(!playerState.value.muted)
}

function onVolumeSlider(percent: number) {
  const level = Math.min(1, Math.max(0, percent / 100))
  props.backend.player.setVolume(level)
  if (playerState.value.muted && level > 0) props.backend.player.setMuted(false)
}

function onVolumeWheel(e: Event) {
  if (!(e instanceof WheelEvent) || e.deltaY === 0) return
  const current = playerState.value.muted ? 0 : Math.round(playerState.value.volume * 100)
  const step = e.deltaY < 0 ? 5 : -5
  onVolumeSlider(Math.min(100, Math.max(0, current + step)))
}

function onPlaybarSeek(e: MouseEvent) {
  if (!playerState.value.duration) return
  const target = e.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
  props.backend.player.seek(playerState.value.duration * ratio)
}

function openQueue() {
  refreshQueue()
  queueOpen.value = true
}


const locatedSongId = ref('')
let locateHighlightTimer: ReturnType<typeof setTimeout> | null = null

async function locateCurrentSong() {
  const listId = playerState.value.playlistId
  const targetId = currentTrackId.value
  if (!listId || !targetId) return

  if (currentView.value !== 'playlist' || activePlaylistId.value !== listId) {
    await openPlaylist(listId)
  }

  await nextTick()
  await new Promise<void>(resolve => {
    requestAnimationFrame(() => {
      resolve()
    })
  })

  const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-song-id]'))
  const rowEl = rows.find(el => el.dataset.songId === targetId)
  if (rowEl) {
    rowEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
    locatedSongId.value = targetId
    if (locateHighlightTimer !== null) clearTimeout(locateHighlightTimer)
    locateHighlightTimer = setTimeout(() => {
      locatedSongId.value = ''
      locateHighlightTimer = null
    }, 1800)
  }
}

async function confirmCreatePlaylist() {
  const name = newPlaylistName.value.trim()
  if (!name) {
    showToast('请输入歌单名称')
    return
  }
  try {
    const id = await props.backend.library.createPlaylist(name)
    newPlaylistName.value = ''
    createPlaylistModalOpen.value = false
    await refreshLibrary()
    await openPlaylist(id)
    showToast(`已创建歌单「${name}」`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '创建失败')
  }
}

// Custom Sources
async function refreshUserSources() {
  try {
    userSources.value = await props.backend.desktop.getSources()
    const settings = await props.backend.desktop.getSettings()
    activeApiSource.value = settings['common.apiSource']
    audioVisualization.value = settings['player.audioVisualization'] ?? true
    downloadEnabled.value = true
    if (!settings['download.enable']) void props.backend.desktop.updateSettings({ 'download.enable': true })
    applyUiFont(String(settings['common.font'] ?? ''))
  } catch {}
}

function openSourceModal() {
  sourceModalOpen.value = true
  void refreshUserSources()
}

const activeSourceName = computed(() => {
  const found = userSources.value.find((s: LX.UserApi.UserApiInfo) => s.id === activeApiSource.value)
  return found?.name ?? '无'
})

async function selectUserSource(id: string) {
  await props.backend.desktop.updateSettings({ 'common.apiSource': id })
  activeApiSource.value = id
  const found = userSources.value.find((s: LX.UserApi.UserApiInfo) => s.id === id)
  showToast(found ? `已切换音源：${found.name}` : '已切换自定义音源')
}

async function cycleUserSource(delta: number) {
  const list = userSources.value
  if (list.length <= 1) return
  const curIdx = list.findIndex((s: LX.UserApi.UserApiInfo) => s.id === activeApiSource.value)
  const nextIdx = curIdx < 0
    ? 0
    : (curIdx + delta + list.length) % list.length
  const target = list[nextIdx]
  if (target) await selectUserSource(target.id)
}

async function removeUserSource(id: string) {
  await props.backend.desktop.removeSources([id])
  await refreshUserSources()
  showToast('已删除音源')
}

async function importDroppedSourceScripts(files: Array<{ name: string, content: string }>) {
  if (!files.length) return
  let imported = 0
  const failures: string[] = []
  for (const file of files) {
    try {
      await props.backend.desktop.importSource(file.content)
      imported++
    } catch (err) {
      failures.push(`${file.name}：${err instanceof Error ? err.message : '导入失败'}`)
    }
  }
  if (imported) await refreshUserSources()
  if (failures.length) {
    showToast(`已导入 ${imported} 个，失败 ${failures.length} 个。${failures[0]}`)
  } else {
    showToast(imported > 1 ? `已拖入并导入 ${imported} 个音源` : `已导入音源：${files[0].name}`)
  }
}

async function importLocalSourceFiles() {
  try {
    const result = await props.backend.desktop.selectFiles({
      title: '选择本地自定义音源脚本',
      properties: ['openFile', 'multiSelections'],
      filters: [{ name: 'JavaScript', extensions: ['js'] }],
    })
    if (result.canceled || !result.filePaths.length) return
    let ok = 0
    for (const filePath of result.filePaths) {
      const script = readFileSync(filePath, 'utf-8')
      await props.backend.desktop.importSource(script)
      ok++
    }
    await refreshUserSources()
    showToast(`已批量导入 ${ok} 个音源`)
  } catch (err) {
    showToast(err instanceof Error ? err.message : '导入失败')
  }
}

const importingSourceUrl = ref(false)

async function importOnlineSourceUrl(rawUrl: string) {
  const url = rawUrl.trim()
  if (!/^https?:\/\//i.test(url)) {
    showToast('请输入以 http:// 或 https:// 开头的音源脚本链接')
    return
  }
  if (importingSourceUrl.value) return
  importingSourceUrl.value = true
  try {
    const req = httpFetch(url, { method: 'get', timeout: 15000 }) as unknown as {
      promise: Promise<{ statusCode?: number, body?: unknown }>
    }
    const res = await req.promise
    if (res.statusCode && res.statusCode >= 400) {
      throw new Error(`下载失败（HTTP ${res.statusCode}）`)
    }
    const script = typeof res.body === 'string'
      ? res.body
      : (res.body instanceof Uint8Array ? Buffer.from(res.body).toString('utf-8') : String(res.body ?? ''))
    if (!script.trim()) {
      throw new Error('获取到的脚本内容为空')
    }
    await props.backend.desktop.importSource(script)
    await refreshUserSources()
    showToast('已成功在线导入音源')
  } catch (err) {
    showToast(err instanceof Error ? err.message : '在线导入失败')
  } finally {
    importingSourceUrl.value = false
  }
}

const checkingUpdate = ref(false)

async function checkForAppUpdate() {
  if (checkingUpdate.value) return
  checkingUpdate.value = true
  try {
    const info = await getVersionInfo()
    const currentVer = process.versions.app || '2.12.6-fixed'
    if (info?.version && compareVer(currentVer, info.version) < 0) {
      showToast(`发现新版本 v${info.version}`)
    } else {
      showToast(`当前已是最新版本 (v${currentVer})`)
    }
  } catch {
    showToast('检查更新失败，请稍后重试')
  } finally {
    checkingUpdate.value = false
  }
}

function toggleDarkMode() {
  darkMode.value = !darkMode.value
  document.documentElement.classList.toggle('ur-dark', darkMode.value)
}

async function toggleDesktopLyric() {
  const next = !desktopLrc.value
  await props.backend.desktop.updateSettings({ 'desktopLyric.enable': next })
  if (next && !playerState.value.playing && appSetting['desktopLyric.pauseHide']) {
    showToast('已开启桌面歌词（已勾选暂停隐藏，播放后自动显示）')
  } else {
    showToast(next ? '已开启桌面歌词' : '已关闭桌面歌词')
  }
}

async function toggleAudioVisualization() {
  audioVisualization.value = !audioVisualization.value
  await props.backend.desktop.updateSettings({ 'player.audioVisualization': audioVisualization.value })
  showToast(audioVisualization.value ? '已开启音频可视化' : '已关闭音频可视化')
}


// Subscriptions & shortcuts
let unsubPlayer: (() => void) | null = null
let unsubLib: (() => void) | null = null
let unsubDl: (() => void) | null = null

function handleGlobalClick(e: MouseEvent) {
  if (!boardDropRef.value?.contains(e.target as Node)) boardDropOpen.value = false
  if (!tagDropRef.value?.contains(e.target as Node)) tagDropOpen.value = false
  if (!searchBoxRef.value?.contains(e.target as Node)) tipListOpen.value = false
  if (e.type === 'click' && e.detail > 0 && e.target instanceof Element) {
    const button = e.target.closest('button, [role="button"]')
    if (
      button instanceof HTMLElement &&
      !button.hasAttribute('data-keep-focus') &&
      document.activeElement === button
    ) {
      requestAnimationFrame(() => {
        if (window.lx?.isEditingHotKey || button.hasAttribute('data-keep-focus')) return
        if (document.activeElement === button) button.blur()
      })
    }
  }
}

function handleKeydown(e: KeyboardEvent) {
  const target = e.target as HTMLElement | null
  if (window.lx?.isEditingHotKey || target?.closest('[data-keep-focus]')) return
  const tag = target?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
    if (e.key === 'Escape') target?.blur()
    return
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchInputRef.value?.focus()
  } else if (e.key === 'Escape') {
    detailOpen.value = false
    queueOpen.value = false
    soundModalOpen.value = false
    sourceModalOpen.value = false
    createPlaylistModalOpen.value = false
  }
}

onMounted(() => {
  void getHistoryList()
  void loadHotSearch(searchSource.value)
  props.backend.desktop.setDialogHandler(async(opts: { message: string, confirmButtonText?: string, cancelButtonText?: string, cancelButton?: boolean }) => {
    return await new Promise<boolean>((resolve) => {
      dialogState.value = { ...opts, resolve }
    })
  })
  unsubPlayer = props.backend.player.subscribe((next: PlayerSnapshot) => {
    playerState.value = next
    currentLyrics.value = props.backend.player.getLyrics()
    refreshQueue()
  })
  unsubLib = props.backend.library.subscribe(() => {
    void refreshLibrary()
  })
  unsubDl = props.backend.downloads.subscribe((tasks: LX.Download.ListItem[]) => {
    downloadTasks.value = tasks
  })
  void refreshLibrary()
  void refreshUserSources()
  document.addEventListener('pointerdown', handleGlobalClick, true)
  document.addEventListener('click', handleGlobalClick, true)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  setDialogHandler(undefined)
  unsubPlayer?.()
  unsubLib?.()
  unsubDl?.()
  props.backend.desktop.setDialogHandler(undefined)
  document.removeEventListener('pointerdown', handleGlobalClick, true)
  document.removeEventListener('click', handleGlobalClick, true)
  document.removeEventListener('keydown', handleKeydown)
})
</script>
