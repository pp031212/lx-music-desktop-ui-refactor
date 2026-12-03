import '@common/error'
import './plugins/i18n'
import { getSetting, onMainWindowInited, onSettingChanged, sendConnectMainWindowEvent } from './utils/ipc'
import { initSetting, mergeSetting } from './store/action'
import { init, getInfo, getStatus, sendDesktopLyricInfo, subscribe } from './core/mainWindowChannel'

const lyricBackend = { getInfo, getStatus, send: sendDesktopLyricInfo, subscribe }

declare global {
  interface Window {
    lxLyricBackend: typeof lyricBackend
  }
}

window.lxLyricBackend = lyricBackend

init()
onMainWindowInited(() => {
  sendConnectMainWindowEvent()
})
onSettingChanged(({ params }) => {
  mergeSetting(params)
})
void getSetting().then(setting => {
  const language = setting['common.langId']
  if (language && window.i18n.availableLocales.includes(language)) {
    window.i18n.setLanguage(language)
    window.setLang(language)
  }
  initSetting(setting)
}).catch(console.error)
