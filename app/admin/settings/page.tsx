'use client'

import { useState, useEffect } from 'react'
import { db } from '@/lib/firebase'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { toast } from 'sonner'
import { ShieldCheck, ShieldOff } from 'lucide-react'
import {
  FREE_QUOTA_CYCLE_DAYS,
  FREE_QUOTA_PER_CYCLE,
  freeQuotaNextOpenLabel,
} from '@/lib/tiers'
import { getFreeQuota, resetFreeQuota, type FreeQuotaState } from '@/lib/free-quota'

/**
 * Admin → Settings: the site-protection toggle + the free-listing quota.
 *
 * Site protection — ON (default): view-source / devtools shortcuts and
 * the right-click menu are blocked for every visitor. OFF: the guard
 * stands down so the owner can test the site with devtools — turn it
 * back ON when testing is done. The value lives in Firestore
 * (settings/site, protectionEnabled); only an admin can write it
 * (see firestore.rules).
 *
 * Free-listing quota — free listings are approved up to 10 per 90-day
 * cycle (settings/site: freeQuotaCycleStart + freeQuotaUsed). When the
 * quota is full, the Free option is disabled on the add-listing forms
 * and approving a free listing is blocked. Approving a free listing
 * while the quota is open uses one slot automatically.
 */
export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [protection, setProtection] = useState(true) // default ON
  const [saving, setSaving] = useState(false)
  const [quota, setQuota] = useState<FreeQuotaState | null>(null)
  const [quotaResetting, setQuotaResetting] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const snap = await getDoc(doc(db, 'settings', 'site'))
        if (
          snap.exists() &&
          typeof (snap.data() as any).protectionEnabled === 'boolean'
        ) {
          setProtection((snap.data() as any).protectionEnabled)
        }
      } catch {
        // Unreadable (doc missing or rules not published yet) => ON.
      }
      // Quota: read through the shared helper (code defaults apply
      // when the doc has no quota fields yet).
      try {
        setQuota(await getFreeQuota())
      } catch {
        // Unreadable — the quota section shows a fallback note.
      }
      setLoading(false)
    })()
  }, [])

  const setProtectionValue = async (next: boolean) => {
    setSaving(true)
    try {
      await setDoc(
        doc(db, 'settings', 'site'),
        { protectionEnabled: next },
        { merge: true },
      )
      setProtection(next)
      toast.success(
        next
          ? 'Site protection is ON.'
          : 'Site protection is OFF — remember to turn it back ON after testing.',
      )
    } catch {
      toast.error('Could not save the setting. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleQuotaReset = async () => {
    setQuotaResetting(true)
    try {
      await resetFreeQuota()
      setQuota(await getFreeQuota())
      toast.success('Free quota reset — a new 90-day cycle starts today (0 of 10 used).')
    } catch {
      toast.error('Could not reset the quota. Please try again.')
    } finally {
      setQuotaResetting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">
          Site-wide switches. Only administrators can change these.
        </p>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          {protection ? (
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <ShieldOff className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
          )}
          <div className="min-w-0">
            <h2 className="font-extrabold text-slate-900">Site protection</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              When ON, view-source (Ctrl+U), devtools / inspect shortcuts
              (F12, Ctrl+Shift+I/J/C) and the right-click menu are blocked
              for every visitor. Turn it OFF only while you are testing the
              site with devtools, and turn it back ON when you are done.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed mt-2">
              Note: this stops casual tampering only. Real database security
              comes from the Firestore rules, not from this switch.
            </p>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Loading current setting...</p>
        ) : (
          <div className="flex items-center gap-4">
            <button
              type="button"
              role="switch"
              aria-checked={protection}
              aria-label="Site protection"
              disabled={saving}
              onClick={() => setProtectionValue(!protection)}
              className={`relative w-14 h-8 rounded-full transition-colors shrink-0 cursor-pointer disabled:opacity-60 ${
                protection ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow transition-all ${
                  protection ? 'left-7' : 'left-1'
                }`}
              />
            </button>
            <span className="text-sm font-extrabold text-slate-900">
              {protection ? 'ON' : 'OFF'}
            </span>
            {saving && (
              <span className="text-xs text-slate-500">Saving...</span>
            )}
          </div>
        )}
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="min-w-0">
          <h2 className="font-extrabold text-slate-900">Free listing quota</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Free listings are approved up to {FREE_QUOTA_PER_CYCLE} per {FREE_QUOTA_CYCLE_DAYS}-day
            cycle. When the quota is full, the Free option is disabled on the add-listing forms and
            approving a free listing is blocked. Approving a free listing while the quota is open uses
            one slot automatically.
          </p>
        </div>

        {loading || !quota ? (
          <p className="text-sm text-slate-500">Loading quota status...</p>
        ) : (
          <dl className="text-sm text-slate-700 space-y-1">
            <div className="flex gap-2">
              <dt className="font-bold">Cycle start:</dt>
              <dd>{quota.cycleStart}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-bold">Used:</dt>
              <dd>
                {quota.used} of {FREE_QUOTA_PER_CYCLE}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-bold">Status:</dt>
              <dd>
                {quota.isOpen
                  ? `Open — ${FREE_QUOTA_PER_CYCLE - quota.used} free slot${FREE_QUOTA_PER_CYCLE - quota.used === 1 ? '' : 's'} left`
                  : 'Full — Free is disabled on the add-listing forms'}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-bold">Next reset:</dt>
              <dd>
                {quota.nextResetLabel} (next free listings open{' '}
                {freeQuotaNextOpenLabel(quota.cycleStart)})
              </dd>
            </div>
          </dl>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleQuotaReset}
            disabled={quotaResetting || loading}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl cursor-pointer"
          >
            {quotaResetting ? 'Resetting...' : 'Reset quota (start a new 90-day cycle)'}
          </button>
          <p className="text-xs text-slate-400">
            Resetting starts a fresh cycle today with 0 of {FREE_QUOTA_PER_CYCLE} used. A cycle also
            rolls over automatically once 90 days have passed.
          </p>
        </div>
      </section>
    </div>
  )
}
