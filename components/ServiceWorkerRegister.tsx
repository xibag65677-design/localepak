'use client'

import { useEffect } from 'react'

// Registers the admin PWA service worker (public/sw.js) so the app is
// installable. No caching — the worker is a network pass-through.
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Registration is best-effort; the site works without it.
      })
    }
  }, [])
  return null
}
