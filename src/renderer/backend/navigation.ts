interface NavigationRequest {
  path: string
  query: Record<string, string | number | null>
}

let pending: NavigationRequest | undefined
const listeners = new Set<(request: NavigationRequest) => void>()

export function requestNavigation(request: NavigationRequest) {
  if (!listeners.size) pending = request
  for (const listener of listeners) listener(request)
}

export function onNavigation(listener: (request: NavigationRequest) => void) {
  listeners.add(listener)
  if (pending) {
    const request = pending
    pending = undefined
    listener(request)
  }
  return () => {
    listeners.delete(listener)
  }
}
