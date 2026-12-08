// ============================================================
// LocalePak — listing tiers (FREE + fast-track)
// ------------------------------------------------------------
// Listing on LocalePak is FREE. Every new listing (business,
// company, job, professional profile) starts on the Free tier:
// reviewed before approval, 10 free approvals per 90-day cycle
// (see FREE_QUOTA_* below). Owners who want their listing sooner
// can pick a fast-track plan instead — prices appear ONLY on the
// payment screen; no price is shown anywhere else on the site.
//
//   Free     PKR 0   — free listing, reviewed before approval
//   Basic    PKR 99  — fast-track listing + priority indexing
//   Premium  PKR 199 — edits + up to 3 projects + 3 blog posts,
//                     fast indexing within 72 hours
//   Featured PKR 299 — edits + up to 5 projects + 5 blog posts,
//                     indexing within 24–48 hours
//
// The selected plan's price is shown big above the plan cards on the
// submit form (and again on the payment screen); the default paid
// plan when the free quota is full is Premium (PKR 199) — the buyer
// can switch to Basic or Featured by tapping another card.
//
// Tier rules:
// - Free / Basic listings can never be edited. The owner can delete
//   the listing and submit a new one instead.
// - Premium / Featured owners request edits from their dashboard. An
//   approved edit goes live at the next weekly release boundary
//   (lib/release.ts) — the same 7-day batch rhythm as newly
//   approved businesses.
// - Projects live on the listing document itself (an array),
//   so they need no extra collection. Blog posts are their own
//   collection (blog_posts) and need admin approval.
// ============================================================

export type ListingTier = 'free' | 'basic' | 'premium' | 'featured'

export type ListingType = 'business' | 'company' | 'job' | 'professional'

export const LISTING_COLLECTION: Record<ListingType, string> = {
  business: 'businesses',
  company: 'companies',
  job: 'jobs',
  professional: 'professionals',
}

export const LISTING_TYPE_LABEL: Record<ListingType, string> = {
  business: 'business listing',
  company: 'company profile',
  job: 'job post',
  professional: 'professional profile',
}

export const LISTING_TYPE_DASHBOARD: Record<ListingType, 'Business' | 'Company' | 'Job' | 'Professional'> = {
  business: 'Business',
  company: 'Company',
  job: 'Job',
  professional: 'Professional',
}

export type TierDef = {
  label: string
  price: number
  tagline: string
  features: string[]
  canEdit: boolean
  projectLimit: number
  blogLimit: number
}

export const TIERS: Record<ListingTier, TierDef> = {
  free: {
    label: 'Free',
    price: 0,
    tagline: 'Free listing — reviewed before approval',
    features: ['Listed on LocalePak after approval', 'Shows in search, city and category pages', 'No edits after submission'],
    canEdit: false,
    projectLimit: 0,
    blogLimit: 0,
  },
  basic: {
    label: 'Basic',
    price: 99,
    tagline: 'Fast-track listing',
    features: ['Fast-track listing', 'Priority indexing after approval', 'Shows in search, city and category pages', 'No edits after submission'],
    canEdit: false,
    projectLimit: 0,
    blogLimit: 0,
  },
  premium: {
    label: 'Premium',
    price: 199,
    tagline: 'Edit anytime + showcase work',
    features: ['Everything in Basic', 'Edit your listing (via approval)', 'Up to 3 projects on your listing', 'Publish up to 3 blog posts', 'Fast indexing within 72 hours'],
    canEdit: true,
    projectLimit: 3,
    blogLimit: 3,
  },
  featured: {
    label: 'Featured',
    price: 299,
    tagline: 'Maximum visibility + content',
    features: ['Everything in Premium', 'Up to 5 projects on your listing', 'Publish up to 5 blog posts', 'Indexing within 24–48 hours'],
    canEdit: true,
    projectLimit: 5,
    blogLimit: 5,
  },
}

export const TIER_ORDER: ListingTier[] = ['free', 'basic', 'premium', 'featured']

export function tierLabel(tier?: string | null): string {
  if (tier === 'free') return 'Free'
  if (tier === 'premium') return 'Premium'
  if (tier === 'featured') return 'Featured'
  return 'Basic'
}

export function tierPrice(tier?: string | null): number {
  if (tier === 'free') return TIERS.free.price
  if (tier === 'premium') return TIERS.premium.price
  if (tier === 'featured') return TIERS.featured.price
  return TIERS.basic.price
}

export function canEditTier(tier?: string | null): boolean {
  return tier === 'premium' || tier === 'featured'
}

export function projectLimitFor(tier?: string | null): number {
  if (tier === 'premium') return TIERS.premium.projectLimit
  if (tier === 'featured') return TIERS.featured.projectLimit
  return 0
}

export function blogLimitFor(tier?: string | null): number {
  if (tier === 'premium') return TIERS.premium.blogLimit
  if (tier === 'featured') return TIERS.featured.blogLimit
  return 0
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`
}

// ------------------------------------------------------------
// FREE QUOTA — 10 approved free listings per 90-day cycle.
// ------------------------------------------------------------
// The quota lives in Firestore (settings/site: freeQuotaCycleStart
// + freeQuotaUsed) and is publicly readable under firestore.rules
// (settings/site allows a public get). The code defaults below are
// the fallback when the doc has no quota fields yet: cycle 1 runs
// from 2026-11-17 and is already FULL (the owner approved 10 free
// listings), so the next free listings open on 2027-02-15. When a
// cycle elapses, a new one begins automatically (used resets to 0).
// NOTE: the "10 free approved" figure is the owner's stated count —
// it is a policy constant, not a measured statistic.

export const FREE_QUOTA_PER_CYCLE = 10
export const FREE_QUOTA_CYCLE_DAYS = 90
export const FREE_QUOTA_CYCLE_START = '2026-11-17'
export const FREE_QUOTA_INITIAL_USED = 10

const FREE_QUOTA_CYCLE_MS = FREE_QUOTA_CYCLE_DAYS * 24 * 60 * 60 * 1000

/** Parse an ISO date (YYYY-MM-DD) as UTC midnight. */
export function freeQuotaCycleStartMs(cycleStart: string): number {
  const ms = Date.parse(`${cycleStart}T00:00:00Z`)
  return Number.isFinite(ms) ? ms : Date.parse(`${FREE_QUOTA_CYCLE_START}T00:00:00Z`)
}

/** The date the given cycle ends and the next free listings open. */
export function freeQuotaResetDate(cycleStart: string): Date {
  return new Date(freeQuotaCycleStartMs(cycleStart) + FREE_QUOTA_CYCLE_MS)
}

/** '15 Feb 2027' style label for the next reset date. */
export function freeQuotaNextOpenLabel(cycleStart: string): string {
  return freeQuotaResetDate(cycleStart).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Roll the stored cycle forward in 90-day blocks from its start.
 * Returns the cycle that `nowMs` falls in — a new cycle starts with
 * used = 0. The stored fields are only rewritten when a slot is
 * claimed or an admin resets the quota (see lib/free-quota.ts).
 */
export function resolveFreeQuotaCycle(
  cycleStart: string,
  used: number,
  nowMs: number,
): { cycleStart: string; used: number } {
  const startMs = freeQuotaCycleStartMs(cycleStart)
  if (nowMs < startMs + FREE_QUOTA_CYCLE_MS) return { cycleStart, used }
  const elapsed = Math.floor((nowMs - startMs) / FREE_QUOTA_CYCLE_MS)
  const newStart = new Date(startMs + elapsed * FREE_QUOTA_CYCLE_MS)
  return { cycleStart: newStart.toISOString().slice(0, 10), used: 0 }
}

export type Project = {
  title: string
  description: string
  link?: string
}

/** A project is valid only with a title and a description. */
export function isValidProject(p: any): p is Project {
  return (
    p &&
    typeof p.title === 'string' &&
    p.title.trim().length > 0 &&
    typeof p.description === 'string' &&
    p.description.trim().length > 0
  )
}
