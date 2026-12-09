interface DialogOptions {
  message: string
  showCancel?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  selection?: boolean
}

type DialogHandler = (options: DialogOptions) => boolean | Promise<boolean>

let handler: DialogHandler | undefined
const pendingQueue: Array<{ request: DialogOptions, resolve: (confirmed: boolean) => void }> = []

export function setDialogHandler(next?: DialogHandler) {
  handler = next
  if (handler && pendingQueue.length) {
    const queued = pendingQueue.splice(0)
    for (const item of queued) {
      void Promise.resolve(handler(item.request)).then(item.resolve, () => item.resolve(false))
    }
  }
}

const showDialog = async(options: DialogOptions | string): Promise<boolean> => {
  const request = typeof options === 'string' ? { message: options } : options
  if (handler) return handler(request)
  return new Promise<boolean>((resolve) => {
    pendingQueue.push({ request, resolve })
  })
}

export const dialog = Object.assign(showDialog, {
  async confirm(options: DialogOptions | string) {
    return showDialog({ ...(typeof options === 'string' ? { message: options } : options), showCancel: true })
  },
})
