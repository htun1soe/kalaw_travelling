import { appPathname, siteUrl } from './sitePaths.js'

const visitorStorageKey = 'kalaw.home.visitor'

function visitorId() {
  const saved = localStorage.getItem(visitorStorageKey)
  if (saved) return saved

  function createIfMissing() {
    // A second tab may have created the ID while this tab waited for the lock.
    const existing = localStorage.getItem(visitorStorageKey)
    if (existing) return existing
    const id = crypto.randomUUID()
    localStorage.setItem(visitorStorageKey, id)
    return id
  }
  return navigator.locks ? navigator.locks.request(visitorStorageKey, createIfMissing) : createIfMissing()
}

async function sendView(path) {
  try {
    const body = JSON.stringify({ visitor_id: await visitorId(), event_id: crypto.randomUUID(), path })
    const options = {
      method: 'POST', body, keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    }
    const endpoint = siteUrl('/api/analytics/home-views')
    const response = await fetch(endpoint, options).catch(() => null)
    if (!response || response.status >= 500) await fetch(endpoint, options)
  } catch {
    // Storage or networking can be unavailable. The page still works.
  }
}

export function startHomeTraffic() {
  if (!crypto.randomUUID || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return
  let previousPath

  function record() {
    if (document.visibilityState !== 'visible') return
    const path = appPathname(location.pathname).replace(/\/+$/, '') || '/home'
    if (path === previousPath) return
    previousPath = path
    if (path === '/home' || path.startsWith('/home/')) void sendView(path)
  }

  function onPageShow(event) {
    if (event.persisted) previousPath = undefined
    record()
  }

  record()
  window.addEventListener('pageshow', onPageShow)
  window.addEventListener('popstate', record)
  window.navigation?.addEventListener('currententrychange', record)
  document.addEventListener('visibilitychange', record)
  return () => {
    window.removeEventListener('pageshow', onPageShow)
    window.removeEventListener('popstate', record)
    window.navigation?.removeEventListener('currententrychange', record)
    document.removeEventListener('visibilitychange', record)
  }
}
