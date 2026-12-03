import '@common/error'
import './core/globalData'
import './event'
import './plugins/i18n'

import { createApp } from 'vue'
import { backend, type LxBackend } from './backend'
import useApp from './core/useApp'
import { initSetting } from './store/setting'
import { getSetting } from './utils/ipc'
import { mountUi } from './ui'

window.lxBackendReady = getSetting().then(async setting => {
  const preferredLanguage = setting['common.langId']
  const language = preferredLanguage && window.i18n.availableLocales.includes(preferredLanguage)
    ? preferredLanguage
    : 'zh-cn'
  window.i18n.setLanguage(language)
  window.setLang(language)
  initSetting(setting)

  return new Promise<LxBackend>((resolve, reject) => {
    createApp({
      setup() {
        const start = useApp()
        void start().then(() => {
          resolve(backend)
        }, reject)
        return () => null
      },
    }).mount('#backend-runtime')
  })
})

void window.lxBackendReady.then(mountUi).catch(error => {
  console.error(error)
  const root = document.getElementById('root')
  if (root) root.textContent = '后端启动失败，请查看控制台。'
})
