
const key = 'forge-shell-a73d15a0d098f24b'
self.addEventListener('install', event => {
  self.skipWaiting()
  event.waitUntil(caches.open(key).then(cache => cache.addAll(["./","./index.html","./manifest.webmanifest","./pwa-icon.svg","./assets/index-gu5UQQ4S.js","./assets/forge-scene-ZMrPz8Bf.js","./assets/library-preview-DrQaTEQ8.js","./assets/module-uvUhLKWS.js","./assets/index-DHOAfUUT.css","./assets/optimization-worker-VRttWKrs.js"])))
})
self.addEventListener('activate', event => event.waitUntil(Promise.all([
  caches.keys().then(keys => Promise.all(keys.filter(name => name.startsWith('forge-shell-') && name !== key).map(name => caches.delete(name)))),
  clients.claim()
])))
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return
  event.respondWith(caches.open(key).then(async cache => {
    if (event.request.mode === 'navigate') {
      try {
        const fresh = await fetch(event.request)
        if (fresh && fresh.ok) cache.put('./index.html', fresh.clone())
        return fresh
      } catch {
        return (await cache.match('./index.html')) || (await cache.match('./'))
      }
    }
    const cached = await cache.match(event.request)
    if (cached) return cached
    const response = await fetch(event.request)
    if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
      cache.put(event.request, response.clone()).catch(() => {})
    }
    return response
  }))
})
