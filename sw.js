const CACHE = 'smiyle-vitrine-v3'
const PRECACHE = [
  '/',
  '/psicologia/',
  '/prints/agenda.png',
  '/prints/psico/agenda.png',
]

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(PRECACHE.map((u) => fetch(u, { cache: 'reload' }).then((r) => { if (r.ok) return cache.put(u, r) }).catch(() => {}))))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('smiyle-vitrine-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return
  const url = new URL(e.request.url)

  // Fontes do Google -> Cache-First (zero piscada de fonte ao recarregar)
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(e.request)
      if (cached) return cached
      try {
        const res = await fetch(e.request)
        if (res.ok) cache.put(e.request, res.clone()).catch(() => {})
        return res
      } catch {
        return Response.error()
      }
    })())
    return
  }

  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/cdn-cgi/')) return

  // Páginas da vitrine (/ e /psicologia/) -> Stale-While-Revalidate (abertura e F5 instantâneos)
  if (e.request.mode === 'navigate') {
    const key = url.pathname === '/psicologia' ? '/psicologia/' : url.pathname
    const net = fetch(key, { cache: 'no-store' }).then(async (res) => {
      if (res?.ok && (res.headers.get('content-type') || '').includes('text/html')) {
        const cache = await caches.open(CACHE)
        await cache.put(key, res.clone())
      }
      return res
    }).catch(() => null)
    e.respondWith((async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(key)
      if (cached) {
        e.waitUntil(net)
        return cached
      }
      return (await net) || Response.error()
    })())
    return
  }

  // Prints -> Stale-While-Revalidate
  if (url.pathname.startsWith('/prints/')) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE)
      const cached = await cache.match(url.pathname)
      const net = fetch(e.request).then(async (res) => {
        if (res.ok) await cache.put(url.pathname, res.clone())
        return res
      }).catch(() => null)
      if (cached) {
        e.waitUntil(net)
        return cached
      }
      return (await net) || Response.error()
    })())
  }
})
