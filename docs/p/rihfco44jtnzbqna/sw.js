const PRECACHE = ["assets/index-B5wFlsrz.css","assets/index-B7UkPeYd.js","frame-bust.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest"]
const root = new URL('./', self.location)
const shell = PRECACHE.map((path) => new URL(path, root).href)
const CACHE = 'taytu-phone-shell-3'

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
