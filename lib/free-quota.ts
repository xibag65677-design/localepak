// ============================================================
// LocalePak — free-listing quota (Firestore-backed)
// ------------------------------------------------------------
// The free quota lives in Firestore doc settings/site:
//   freeQuotaCycleStart: 'YYYY-MM-DD' (cycle start)
//   freeQuotaUsed: number (approved free listings this cycle)
//
// Public read is allowed by firestore.rules (settings/site allows
// a public get — the same doc the protection guard already reads
// client-side), so the add-listing forms can check it before
// offering the Free tier. Writes are admin-only. When the doc has
// no quota fields yet, the code defaults in lib/tiers.ts apply
// (cycle from 2026-11-17, already FULL with 10 used).
// ============================================================

import { db } from '@/lib/firebase'
import { doc, getDoc, runTransaction, setDoc } from 'firebase/firestore'
import {
  FREE_QUOTA_CYCLE_DAYS,
  FREE_QUOTA_CYCLE_START,
  FREE_QUOTA_INITIAL_USED,
  FREE_QUOTA_PER_CYCLE,
  freeQuotaNextOpenLabel,
  freeQuotaResetDate,
  resolveFreeQuotaCycle,
} from '@/lib/tiers'

export type FreeQuotaState = {
  /** Effective cycle start (rolled forward when a cycle elapsed). */
  cycleStart: string
  /** Approved free listings in the effective cycle. */
  used: number
  /** True when a free listing can still be approved this cycle. */
  isOpen: boolean
  /** Date the current cycle ends / the next free listings open. */
  nextReset: Date
  /** '15 Feb 2027' style label for nextReset. */
  nextResetLabel: string
}

function defaults(): { cycleStart: string; used: number } {
  return { cycleStart: FREE_QUOTA_CYCLE_START, used: FREE_QUOTA_INITIAL_USED }
}

/** Read the quota state (public read; falls back to code defaults). */
export async function getFreeQuota(nowMs: number = Date.now()): Promise<FreeQuotaState> {
  let { cycleStart, used } = defaults()
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'))
    if (snap.exists()) {
      const d = snap.data() as any
      if (typeof d.freeQuotaCycleStart === 'string' && d.freeQuotaCycleStart) {
        cycleStart = d.freeQuotaCycleStart
      }
      if (typeof d.freeQuotaUsed === 'number' && Number.isFinite(d.freeQuotaUsed)) {
        used = Math.max(0, Math.floor(d.freeQuotaUsed))
      }
    }
  } catch {
    // Unreadable (offline / rules not published yet) — code defaults.
  }
  const resolved = resolveFreeQuotaCycle(cycleStart, used, nowMs)
  const nextReset = freeQuotaResetDate(resolved.cycleStart)
  return {
    cycleStart: resolved.cycleStart,
    used: resolved.used,
    isOpen: resolved.used < FREE_QUOTA_PER_CYCLE,
    nextReset,
    nextResetLabel: freeQuotaNextOpenLabel(resolved.cycleStart),
  }
}

/**
 * Claim one free-quota slot (admin approve path). Runs as a
 * transaction so two simultaneous approvals cannot overshoot the
 * 10-per-cycle cap. Returns { claimed, nextResetLabel }: claimed is
 * false when the quota is full — the caller must then block the
 * approval. A claimed slot writes the rolled-forward cycle start so
 * a new cycle persists from the first claim after a rollover.
 */
export async function claimFreeQuotaSlot(): Promise<{ claimed: boolean; nextResetLabel: string }> {
  const ref = doc(db, 'settings', 'site')
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref)
    let { cycleStart, used } = defaults()
    if (snap.exists()) {
      const d = snap.data() as any
      if (typeof d.freeQuotaCycleStart === 'string' && d.freeQuotaCycleStart) {
        cycleStart = d.freeQuotaCycleStart
      }
      if (typeof d.freeQuotaUsed === 'number' && Number.isFinite(d.freeQuotaUsed)) {
        used = Math.max(0, Math.floor(d.freeQuotaUsed))
      }
    }
    const resolved = resolveFreeQuotaCycle(cycleStart, used, Date.now())
    const nextResetLabel = freeQuotaNextOpenLabel(resolved.cycleStart)
    if (resolved.used >= FREE_QUOTA_PER_CYCLE) return { claimed: false, nextResetLabel }
    tx.set(
      ref,
      { freeQuotaCycleStart: resolved.cycleStart, freeQuotaUsed: resolved.used + 1 },
      { merge: true },
    )
    return { claimed: true, nextResetLabel }
  })
}

/**
 * Admin reset: start a fresh 90-day cycle now (used = 0). Used by
 * the reset control on Admin → Settings.
 */
export async function resetFreeQuota(nowMs: number = Date.now()): Promise<void> {
  const start = new Date(nowMs).toISOString().slice(0, 10)
  await setDoc(
    doc(db, 'settings', 'site'),
    { freeQuotaCycleStart: start, freeQuotaUsed: 0 },
    { merge: true },
  )
}

export { FREE_QUOTA_CYCLE_DAYS, FREE_QUOTA_PER_CYCLE }
