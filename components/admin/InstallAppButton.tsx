'use client'

import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

// Minimal typing for the install prompt event (not in lib.dom yet).
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

// Admin-only "Install App" button. It appears only when the browser says
// the app is installable (beforeinstallprompt) and hides once the app is
// already installed (standalone display mode). Rendered only inside the
// admin layout — never on the public website.
export default function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    // Hide the button when the app is already installed (standalone mode).
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true
    if (standalone) {
      setInstalled(true)
      return
    }
    // The prompt fires once and may already have fired before React
    // hydrated (common on slow mobile connections): the root layout
    // captures it early into window.__deferredInstallPrompt.
    const w = window as unknown as { __deferredInstallPrompt?: BeforeInstallPromptEvent }
    if (w.__deferredInstallPrompt) {
      setDeferredPrompt(w.__deferredInstallPrompt)
    }
    const onBipReady = () => {
      if (w.__deferredInstallPrompt) setDeferredPrompt(w.__deferredInstallPrompt)
    }
    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    const onAppInstalled = () => {
      setInstalled(true)
      setDeferredPrompt(null)
    }
    window.addEventListener('bip-ready', onBipReady)
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onAppInstalled)
    return () => {
      window.removeEventListener('bip-ready', onBipReady)
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onAppInstalled)
    }
  }, [])

  if (installed || !deferredPrompt) return null

  const handleInstall = async () => {
    if (!deferredPrompt) return
    await deferredPrompt.prompt()
    const choice = await deferredPrompt.userChoice
    if (choice.outcome === 'accepted') {
      setInstalled(true)
    }
    ;(window as unknown as { __deferredInstallPrompt?: unknown }).__deferredInstallPrompt = undefined
    setDeferredPrompt(null)
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white whitespace-nowrap cursor-pointer text-left w-full"
    >
      <Download className="w-4 h-4 shrink-0" /> Install App
    </button>
  )
}
