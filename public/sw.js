const CACHE_NAME = '__SW_VERSION__'
const SHELL_URLS = [
  '/',
  '/offline.html',
  '/so95-logo.svg',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/apple-touch-icon.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_URLS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  // Never intercept cross-origin requests (Workers API, Turnstile, Google Fonts, etc.)
  if (url.origin !== self.location.origin) return
  // Never cache the Service Worker script itself or large audio files
  if (url.pathname === '/sw.js' || url.pathname.endsWith('.mp3')) return

  const isHtml =
    request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')
  const isVolatile =
    isHtml ||
    url.pathname.endsWith('.webmanifest') ||
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.xml') ||
    url.pathname.endsWith('.svg')

  // Network-first (bypassing HTTP cache) for HTML, manifest, SVG, and sitemap
  if (isVolatile) {
    event.respondWith(
      fetch(request, { cache: 'no-store' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(async () => (await caches.match(request)) || (await caches.match('/offline.html'))),
    )
    return
  }

  // Immutable hashed bundles (/assets/*) and images: cache-first with background refresh
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached && url.pathname.includes('/assets/')) return cached
      const networkFetch = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => cached)
      return cached || networkFetch
    }),
  )
})
