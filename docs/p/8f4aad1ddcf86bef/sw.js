const PRECACHE = ["_headers","assets/index-BXxiUXAW.css","assets/index-D6SRTC4a.js","assets/rubik-hebrew-400-normal-BQDoxs6C.woff","assets/rubik-hebrew-400-normal-Dp0lvSRB.woff2","assets/rubik-hebrew-500-normal--anb7y8_.woff","assets/rubik-hebrew-500-normal-B_5jqoVI.woff2","assets/rubik-hebrew-600-normal-BGAyptFf.woff","assets/rubik-hebrew-600-normal-CpCbvE17.woff2","assets/rubik-hebrew-700-normal-B2Hm7hpE.woff","assets/rubik-hebrew-700-normal-Da14F88e.woff2","assets/rubik-latin-400-normal-BV1Ho3GG.woff","assets/rubik-latin-400-normal-j0pmKyiQ.woff2","assets/rubik-latin-700-normal-D-tMm-eS.woff2","assets/rubik-latin-700-normal-KHOtubUA.woff","frame-bust.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
const root = new URL('./', self.location)
const shell = PRECACHE.map((path) => new URL(path, root).href)
const CACHE = 'taytu-phone-shell-5'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(shell)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin) return
  event.respondWith((async () => {
    const cached = await caches.match(event.request)
    if (cached) return cached
    if (event.request.mode === 'navigate') {
      const index = await caches.match(new URL('index.html', root).href)
      if (index) return index
    }
    try {
      return await fetch(event.request)
    } catch {
      return new Response('offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } })
    }
  })())
})
