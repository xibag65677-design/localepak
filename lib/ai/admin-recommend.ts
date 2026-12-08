// ============================================================
// LocalePak — AI agent: Admin Assistant checks (STAGED)
// ------------------------------------------------------------
// Day 6 / Project 02: deterministic duplicate / spam /
// incomplete detection over a review queue, returning a
// RECOMMENDATION only. No approve / reject / delete action
// exists in this module or anywhere in the agent pack — final
// approval stays with the human admin, and payment-proof
// verification stays human too. Ported from the separate
// Project 01 test build (scripts/admin/), proven live
// 2026-11-19: offline 13/13, live 3/3.
// ============================================================

export type QueueListing = {
  id: string
  name: string
  category: string
  city: string
  phone: string
  description: string
  status: 'pending' | 'approved' | 'rejected'
  paymentStatus: 'free' | 'awaiting_payment' | 'verified' | 'payment_rejected'
  proofUploaded: boolean
}

export type AdminCheck = {
  code: string
  severity: 'high' | 'medium' | 'low'
  detail: string
}

export type AdminRecommendation = {
  recommendation: 'approve' | 'review' | 'reject'
  reasons: string[]
  checks: AdminCheck[]
}

function normalizeName(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1)
    .map((t) => (t.endsWith('s') && t.length > 3 ? t.slice(0, -1) : t))
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return digits.startsWith('92') ? digits.slice(2) : digits.replace(/^0/, '')
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  'home-services': ['plumb', 'electric', 'clean', 'repair', 'paint', 'carpent'],
  restaurants: ['restaurant', 'food', 'cafe', 'bakery', 'pizza', 'burger'],
  healthcare: ['clinic', 'hospital', 'doctor', 'dental', 'pharmacy'],
  technology: ['software', 'web', 'app', 'it ', 'computer', 'digital'],
  retail: ['shop', 'store', 'mart', 'bazaar', 'clothing', 'fashion'],
  'real-estate': ['property', 'estate', 'house', 'plot', 'rent'],
  education: ['school', 'academy', 'tuition', 'college', 'institute'],
  automotive: ['car', 'auto', 'mechanic', 'workshop', 'tyre'],
  beauty: ['salon', 'beauty', 'spa', 'barber', 'parlour'],
  'solar-energy': ['solar', 'panel', 'inverter', 'ups'],
}

export function detectIssues(
  listing: QueueListing,
  approved: Array<{ name: string; city: string; phone: string }>
): AdminCheck[] {
  const checks: AdminCheck[] = []
  const nameTokens = new Set(normalizeName(listing.name))

  for (const a of approved) {
    if (a.city.toLowerCase() !== listing.city.toLowerCase()) continue
    const other = new Set(normalizeName(a.name))
    const intersection = [...nameTokens].filter((t) => other.has(t)).length
    const union = new Set([...nameTokens, ...other]).size
    const similarity = union === 0 ? 0 : intersection / union
    if (similarity >= 0.8) {
      checks.push({
        code: 'duplicate_name',
        severity: 'high',
        detail: `Name closely matches an approved listing "${a.name}" in ${a.city} (similarity ${similarity.toFixed(2)}).`,
      })
      break
    }
  }

  const phone = normalizePhone(listing.phone || '')
  if (phone) {
    for (const a of approved) {
      if (a.phone && normalizePhone(a.phone) === phone) {
        checks.push({
          code: 'duplicate_phone',
          severity: 'high',
          detail: 'Phone number is already used by an approved listing.',
        })
        break
      }
    }
  }

  if (!listing.phone) {
    checks.push({
      code: 'missing_phone',
      severity: 'medium',
      detail: 'Phone number is missing.',
    })
  }
  if (!listing.description || listing.description.trim().length < 20) {
    checks.push({
      code: 'missing_description',
      severity: 'medium',
      detail: 'Description is missing or too short.',
    })
  }

  const desc = (listing.description || '').toLowerCase()
  if (/https?:\/\//.test(desc) || /www\./.test(desc)) {
    checks.push({
      code: 'spam_url',
      severity: 'high',
      detail: 'Description contains a URL.',
    })
  }
  const words = desc.split(/\s+/).filter(Boolean)
  const counts = new Map<string, number>()
  for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1)
  for (const [w, n] of counts) {
    if (n >= 4 && w.length > 3) {
      checks.push({
        code: 'spam_keywords',
        severity: 'high',
        detail: `Description repeats the word "${w}" ${n} times.`,
      })
      break
    }
  }
  if (phone && (phone.length < 10 || /(\d)\1{6,}/.test(phone))) {
    checks.push({
      code: 'spam_phone',
      severity: 'high',
      detail: 'Phone number looks fake (bad length or repeated digits).',
    })
  }

  const filed = CATEGORY_KEYWORDS[listing.category] ?? []
  const filedHits = filed.filter((k) => desc.includes(k)).length
  let bestCategory = ''
  let bestHits = 0
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (cat === listing.category) continue
    const hits = keywords.filter((k) => desc.includes(k)).length
    if (hits > bestHits) {
      bestHits = hits
      bestCategory = cat
    }
  }
  if (bestHits >= 2 && filedHits < 2) {
    checks.push({
      code: 'category_mismatch',
      severity: 'medium',
      detail: `Description reads like ${bestCategory}, but the listing is filed under ${listing.category}.`,
    })
  }

  if (listing.status === 'pending') {
    checks.push({
      code: 'pending_status',
      severity: 'low',
      detail: 'Listing is still pending review.',
    })
  }
  if (listing.proofUploaded && listing.paymentStatus !== 'verified') {
    checks.push({
      code: 'proof_awaiting',
      severity: 'medium',
      detail:
        'Payment proof uploaded but not yet verified by a human — never auto-approve before verification.',
    })
  }

  return checks
}

/** Recommendation only. Never approves, rejects or deletes anything. */
export function recommendAdminAction(
  listing: QueueListing,
  approved: Array<{ name: string; city: string; phone: string }>
): AdminRecommendation {
  const checks = detectIssues(listing, approved)
  const reasons = checks.map((c) => c.detail)

  if (checks.some((c) => c.severity === 'high')) {
    return { recommendation: 'reject', reasons, checks }
  }
  if (
    listing.status === 'pending' ||
    listing.proofUploaded ||
    checks.length > 0
  ) {
    return { recommendation: 'review', reasons, checks }
  }
  return { recommendation: 'approve', reasons: [], checks }
}
