interface DialogOptions {
  message: string
  showCancel?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  selection?: boolean
}

type DialogHandler = (options: DialogOptions) => boolean | Promise<boolean>

let handler: DialogHandler | undefined

export function setDialogHandler(next?: DialogHandler) {
  handler = next
}

const showDialog = async(options: DialogOptions | string): Promise<boolean> => {
  const request = typeof options === 'string' ? { message: options } : options
  if (handler) return handler(request)
  console.info(request.message)
  return false
}

export const dialog = Object.assign(showDialog, {
  async confirm(options: DialogOptions | string) {
    return showDialog({ ...(typeof options === 'string' ? { message: options } : options), showCancel: true })
  },
})
