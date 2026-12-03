import type { LxBackend } from './backend'

export function mountUi(backend: LxBackend) {
  const root = document.getElementById('root')
  if (!root) return
  const message = document.createElement('p')
  message.textContent = 'LX Music UR 后端已就绪。'
  const close = document.createElement('button')
  close.type = 'button'
  close.textContent = '关闭窗口'
  close.addEventListener('click', backend.desktop.close)
  root.replaceChildren(message, close)
}
