// ============================================================
// POST /api/ai/admin-review — Admin Assistant (STAGED)
// ------------------------------------------------------------
// Project 02: the admin posts a queue listing, the route runs
// the deterministic duplicate / spam / incomplete checks and
// returns a RECOMMENDATION (approve / review / reject) with
// reasons. It never approves, rejects or deletes anything —
// final approval stays with the human admin in /admin, and
// payment-proof verification stays human too. Optionally
// Gemini writes a one-paragraph briefing grounded ONLY in the
// detection results (says "checked", never "verified").
// Admin-only: Firebase ID token + AI_ADMIN_UID env. Fail-closed.
// ============================================================

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getGeminiClient, GEMINI_MODEL } from '@/lib/ai/gemini'
import { isAdminCaller, verifyIdToken } from '@/lib/ai/auth'
import {
  recommendAdminAction,
  type QueueListing,
} from '@/lib/ai/admin-recommend'
import { checkRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const queueListingSchema = z.object({
  id: z.string().min(1).max(80),
  name: z.string().min(1).max(120),
  category: z.string().min(1).max(80),
  city: z.string().min(1).max(80),
  phone: z.string().max(30),
  description: z.string().max(2000),
  status: z.enum(['pending', 'approved', 'rejected']),
  paymentStatus: z.enum([
    'free',
    'awaiting_payment',
    'verified',
    'payment_rejected',
  ]),
  proofUploaded: z.boolean(),
})

const bodySchema = z.object({
  listing: queueListingSchema,
  approved: z
    .array(
      z.object({
        name: z.string(),
        city: z.string(),
        phone: z.string(),
      })
    )
    .max(500),
  summarize: z.boolean().optional(),
})

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(`ai:${getClientIp(req)}`, RATE_LIMITS.ai)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Try again in a minute.' },
      { status: 429 }
    )
  }
  const caller = await verifyIdToken(req.headers.get('authorization'))
  if (!isAdminCaller(caller)) {
    return NextResponse.json({ error: 'Admin only.' }, { status: 403 })
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const { listing, approved, summarize } = parsed.data

  const rec = recommendAdminAction(listing as QueueListing, approved)

  let summary: string | undefined
  if (summarize && process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient()
      const checksText = rec.checks
        .map((c) => `- [${c.severity}] ${c.code}: ${c.detail}`)
        .join('\n')
      const prompt =
        `You are writing a short admin briefing for a business-listing review queue.\n` +
        `Write ONLY from the facts below. Do not invent any fact, phone number, or issue.\n` +
        `Say the listing was "checked", never "verified" — nothing was verified, only checked for issues.\n` +
        `Listing: ${listing.name} (${listing.category}, ${listing.city}). Phone: ${listing.phone || '(missing)'}. Status: ${listing.status}. Payment: ${listing.paymentStatus}.\n` +
        `Rule-based recommendation: ${rec.recommendation.toUpperCase()}.\n` +
        `Detection results:\n${checksText || '(no issues found)'}\n` +
        `Write one paragraph (40-600 chars) explaining the recommendation in plain words.`
      const res = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: prompt,
      })
      summary = res.text ?? undefined
    } catch {
      summary = undefined
    }
  }

  return NextResponse.json({ ...rec, summary })
}
