import { HOTKEY_PLAYER } from './hotKey'

const local: LX.HotKeyConfig = {
  enable: true,
  keys: {
    space: {
      type: HOTKEY_PLAYER.toggle_play.type,
      name: HOTKEY_PLAYER.toggle_play.name,
      action: HOTKEY_PLAYER.toggle_play.action,
    },
    arrowleft: {
      type: HOTKEY_PLAYER.prev.type,
      name: HOTKEY_PLAYER.prev.name,
      action: HOTKEY_PLAYER.prev.action,
    },
    arrowright: {
      type: HOTKEY_PLAYER.next.type,
      name: HOTKEY_PLAYER.next.name,
      action: HOTKEY_PLAYER.next.action,
    },
  },
}

const global: LX.HotKeyConfig = {
  enable: false,
  keys: {},
}

export default {
  local,
  global,
}
