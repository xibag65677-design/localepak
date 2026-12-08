// Service worker placeholder
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim())
})

// Minimal fetch handler (network pass-through, no caching) — required so
// the admin app is installable as a PWA.
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request))
})
