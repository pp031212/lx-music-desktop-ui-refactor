import { BrowserWindow } from 'electron'
import { getMainWindow } from './main'

export interface SourceDialOption {
  id: string
  name: string
  iconDataUrl: string
}

export interface SourceDialPayload {
  localCx: number
  localCy: number
  activeId: string
  options: SourceDialOption[]
  isDark: boolean
  accent: string
  accentSoft: string
  accentBorder: string
  bgCard: string
  bgElevated: string
  borderSubtle: string
  textPrimary: string
}

export interface SourceDialResult {
  action: 'select' | 'close'
  id?: string
}

const WIN_W = 260
const WIN_H = 286
const CENTER_X = 130
const CENTER_Y = 122

let dialWindow: BrowserWindow | null = null
let dialReady = false
let pendingResolve: ((res: SourceDialResult) => void) | null = null

function buildDialHtml(): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; }
  html, body {
    width: ${WIN_W}px;
    height: ${WIN_H}px;
    overflow: hidden;
    background: transparent !important;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  .stage {
    position: relative;
    width: 100%;
    height: 100%;
    background: transparent;
  }
  .dial-wrap {
    position: absolute;
    left: ${CENTER_X - 104}px;
    top: ${CENTER_Y - 104}px;
    width: 208px;
    height: 208px;
    opacity: 0;
    transform: scale(0.32) rotate(-65deg);
    transform-origin: center center;
    transition: opacity 210ms ease, transform 320ms cubic-bezier(0.22, 1.28, 0.36, 1);
  }
  .dial-wrap.open {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
  .dial-wrap.closing {
    opacity: 0;
    transform: scale(0.38) rotate(-40deg);
    transition: opacity 150ms ease-in, transform 170ms ease-in;
  }
  .dial-plate {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: var(--dial-bg);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1.5px solid var(--border-subtle);
    box-shadow: var(--dial-shadow);
  }
  .dial-plate::before {
    content: "";
    position: absolute;
    inset: 10px;
    border-radius: 50%;
    border: 1px dashed var(--accent-border);
    opacity: 0.6;
    pointer-events: none;
  }
  .dial-rotor {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    will-change: transform;
  }
  .dial-hole {
    position: absolute;
    width: 44px;
    height: 44px;
    margin-left: -22px;
    margin-top: -22px;
    border-radius: 50%;
    border: 1.5px solid var(--border-subtle);
    background: var(--bg-card);
    box-shadow: 0 3px 10px rgba(15, 23, 42, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 160ms cubic-bezier(0.34, 1.56, 0.64, 1), border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
  }
  .dial-hole:hover {
    transform: scale(1.13);
    border-color: var(--accent);
    box-shadow: 0 0 0 4px var(--accent-soft), 0 6px 14px rgba(15, 23, 42, 0.16);
    z-index: 4;
  }
  .dial-hole.selected {
    border-color: var(--accent);
    background: var(--accent-soft);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
  .dial-hole-inner {
    display: flex;
    align-items: center;
    justify-content: center;
    will-change: transform;
  }
  .dial-hole img {
    width: 21px;
    height: 21px;
    object-fit: contain;
    pointer-events: none;
  }
  .dial-center-ring {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 60px;
    height: 60px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
    pointer-events: none;
    z-index: 6;
  }
  .dial-center-btn {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 40px;
    height: 40px;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 1.5px solid var(--accent);
    background: var(--bg-card);
    box-shadow: 0 0 0 4px var(--accent-soft), 0 4px 12px rgba(15, 23, 42, 0.14);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
    transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .dial-center-btn:hover {
    transform: translate(-50%, -50%) scale(1.06);
  }
  .dial-center-btn img {
    width: 20px;
    height: 20px;
    object-fit: contain;
    pointer-events: none;
  }
  .dial-caption {
    position: absolute;
    left: 50%;
    top: ${CENTER_Y + 114}px;
    transform: translateX(-50%);
    padding: 4px 12px;
    border-radius: 999px;
    background: var(--bg-card);
    border: 1px solid var(--border-subtle);
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 180ms ease;
    pointer-events: none;
  }
  .dial-caption.open { opacity: 1; }
  .cap-name { font-size: 11px; font-weight: 700; color: var(--text-primary); }
  .cap-sub { font-size: 10px; font-weight: 600; color: var(--accent); }
</style>
</head>
<body>
  <div class="stage" id="stage">
    <div class="dial-wrap" id="dialWrap">
      <div class="dial-plate">
        <div class="dial-rotor" id="dialRotor"></div>
        <div class="dial-center-ring"></div>
        <button type="button" class="dial-center-btn" id="centerBtn" title="点击收起轮盘">
          <img id="centerImg" src="" alt="" />
        </button>
      </div>
    </div>
    <div class="dial-caption" id="dialCaption">
      <span class="cap-name" id="capName"></span>
      <span class="cap-sub" id="capSub">滚轮可切</span>
    </div>
  </div>
<script>
  const stage = document.getElementById('stage');
  const dialWrap = document.getElementById('dialWrap');
  const dialRotor = document.getElementById('dialRotor');
  const centerBtn = document.getElementById('centerBtn');
  const centerImg = document.getElementById('centerImg');
  const dialCaption = document.getElementById('dialCaption');
  const capName = document.getElementById('capName');
  const capSub = document.getElementById('capSub');

  let state = { activeId: '', options: [] };
  let busy = false;
  let rafId = null;

  function emitSignal(type, value) {
    document.title = 'lx-dial:' + type + ':' + (value || '') + ':' + Date.now();
  }

  function setAngle(deg) {
    dialRotor.style.transform = 'rotate(' + deg + 'deg)';
    const inners = dialRotor.querySelectorAll('.dial-hole-inner');
    for (let i = 0; i < inners.length; i++) {
      inners[i].style.transform = 'rotate(' + (-deg) + 'deg)';
    }
  }

  function animateSelect(id) {
    if (busy) return;
    busy = true;
    const start = performance.now();
    const duration = 185;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAngle(48 * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = null;
        dialWrap.classList.remove('open');
        dialWrap.classList.add('closing');
        dialCaption.classList.remove('open');
        setTimeout(() => {
          busy = false;
          emitSignal('select', id);
        }, 140);
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function closeWithAnim() {
    if (busy) return;
    busy = true;
    dialWrap.classList.remove('open');
    dialWrap.classList.add('closing');
    dialCaption.classList.remove('open');
    setTimeout(() => {
      busy = false;
      emitSignal('close', '');
    }, 150);
  }

  window.__openDial = function(payload) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    busy = false;
    state = payload;
    const root = document.documentElement.style;
    root.setProperty('--accent', payload.accent);
    root.setProperty('--accent-soft', payload.accentSoft);
    root.setProperty('--accent-border', payload.accentBorder);
    root.setProperty('--bg-card', payload.bgCard);
    root.setProperty('--bg-elevated', payload.bgElevated);
    root.setProperty('--border-subtle', payload.borderSubtle);
    root.setProperty('--text-primary', payload.textPrimary);
    root.setProperty('--dial-bg', payload.isDark ? 'rgba(27, 31, 39, 0.94)' : 'rgba(255, 255, 255, 0.93)');
    root.setProperty('--dial-shadow', payload.isDark ? '0 16px 38px rgba(0, 0, 0, 0.56)' : '0 16px 38px rgba(15, 23, 42, 0.18)');

    const cur = payload.options.find(o => o.id === payload.activeId) || payload.options[0];
    if (cur) {
      centerImg.src = cur.iconDataUrl || '';
      centerImg.alt = cur.name;
      capName.textContent = cur.name;
      capSub.textContent = '点击选源';
    }

    dialRotor.innerHTML = '';
    const count = Math.max(1, payload.options.length);
    const radius = 70;
    const half = 104;
    payload.options.forEach((opt, idx) => {
      const deg = (360 / count) * idx;
      const rad = ((deg - 90) * Math.PI) / 180;
      const x = half + Math.cos(rad) * radius;
      const y = half + Math.sin(rad) * radius;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dial-hole' + (opt.id === payload.activeId ? ' selected' : '');
      btn.style.left = x.toFixed(1) + 'px';
      btn.style.top = y.toFixed(1) + 'px';
      btn.title = opt.name;
      btn.innerHTML = '<span class="dial-hole-inner">' +
        (opt.iconDataUrl ? '<img src="' + opt.iconDataUrl + '" alt="' + opt.name + '" />' : '<span style="font-size:10px;font-weight:700;color:var(--text-primary)">' + opt.name.slice(0, 2) + '</span>') +
        '</span>';
      btn.addEventListener('mouseenter', () => {
        if (busy) return;
        capName.textContent = opt.name;
        capSub.textContent = opt.id === payload.activeId ? '当前平台' : '点击切换';
      });
      btn.addEventListener('mouseleave', () => {
        if (busy || !cur) return;
        capName.textContent = cur.name;
        capSub.textContent = '点击选源';
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        animateSelect(opt.id);
      });
      dialRotor.appendChild(btn);
    });

    setAngle(0);
    dialWrap.classList.remove('closing', 'open');
    dialCaption.classList.remove('open');
    requestAnimationFrame(() => {
      dialWrap.classList.add('open');
      dialCaption.classList.add('open');
    });
  };

  centerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeWithAnim();
  });

  stage.addEventListener('click', (e) => {
    if (e.target === stage) closeWithAnim();
  });

  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (busy || state.options.length <= 1 || e.deltaY === 0) return;
    const curIdx = state.options.findIndex(o => o.id === state.activeId);
    const step = e.deltaY > 0 ? 1 : -1;
    const nextIdx = (curIdx + step + state.options.length) % state.options.length;
    const next = state.options[nextIdx];
    if (next) animateSelect(next.id);
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeWithAnim();
  });
</script>
</body>
</html>`
}

function finishPending(res: SourceDialResult) {
  if (dialWindow && !dialWindow.isDestroyed() && dialWindow.isVisible()) {
    dialWindow.hide()
  }
  const resolve = pendingResolve
  pendingResolve = null
  if (resolve) resolve(res)
}

async function ensureDialWindow(parentWin: BrowserWindow): Promise<BrowserWindow> {
  if (dialWindow && !dialWindow.isDestroyed()) {
    if (!dialReady) {
      await new Promise<void>((resolve) => {
        dialWindow?.webContents.once('did-finish-load', () => {
          dialReady = true
          resolve()
        })
      })
    }
    return dialWindow
  }

  dialReady = false
  dialWindow = new BrowserWindow({
    width: WIN_W,
    height: WIN_H,
    frame: false,
    transparent: true,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    skipTaskbar: true,
    alwaysOnTop: true,
    hasShadow: false,
    show: false,
    backgroundColor: '#00000000',
    parent: parentWin,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  dialWindow.on('blur', () => {
    finishPending({ action: 'close' })
  })

  dialWindow.on('closed', () => {
    dialWindow = null
    dialReady = false
    finishPending({ action: 'close' })
  })

  parentWin.once('closed', () => {
    if (dialWindow && !dialWindow.isDestroyed()) {
      dialWindow.destroy()
      dialWindow = null
    }
  })

  dialWindow.webContents.on('page-title-updated', (event, title) => {
    event.preventDefault()
    if (!title.startsWith('lx-dial:')) return
    const parts = title.split(':')
    const action = parts[1]
    const value = parts[2] ?? ''
    if (action === 'select' && value) {
      finishPending({ action: 'select', id: value })
    } else if (action === 'close') {
      finishPending({ action: 'close' })
    }
  })

  const html = buildDialHtml()
  await dialWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`)
  dialReady = true
  return dialWindow
}

export async function openSourceDialWindow(payload: SourceDialPayload): Promise<SourceDialResult> {
  const mainWin = getMainWindow()
  if (!mainWin || mainWin.isDestroyed()) return { action: 'close' }

  if (pendingResolve) {
    finishPending({ action: 'close' })
  }

  const win = await ensureDialWindow(mainWin)
  const content = mainWin.getContentBounds()
  const x = Math.round(content.x + payload.localCx - CENTER_X)
  const y = Math.round(content.y + payload.localCy - CENTER_Y)

  win.setBounds({ x, y, width: WIN_W, height: WIN_H })
  await win.webContents.executeJavaScript(`window.__openDial(${JSON.stringify(payload)})`)
  win.show()
  win.focus()

  return new Promise<SourceDialResult>((resolve) => {
    pendingResolve = resolve
  })
}

export function closeSourceDialWindow() {
  finishPending({ action: 'close' })
}
