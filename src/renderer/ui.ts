import './frontend/styles.css'
import { createApp } from 'vue'
import type { LxBackend } from './backend'
import App from './frontend/App.vue'

export function mountUi(backend: LxBackend) {
  const root = document.getElementById('root')
  if (!root) return
  root.removeAttribute('style')
  root.innerHTML = ''
  createApp(App, { backend }).mount(root)
}
