// ============================================================
// POST /api/ai/generate-listing — Listing Assistant (STAGED)
// ------------------------------------------------------------
// Day 4 structured outputs as a Next.js API route: a signed-in
// owner posts business basics, Gemini returns a Zod-validated
// SEO listing (title, description, meta, exactly 5 keywords,
// suggested category). The result is RETURNED, never saved —
// the owner reviews it and the existing submission flow saves.
// Signed-in only, rate-limited, server-side key only.
// ============================================================

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getGeminiClient, GEMINI_MODEL, isGeminiConfigured } from '@/lib/ai/gemini'
import { listingSchema, listingJsonSchema } from '@/lib/ai/listing-schema'
import { verifyIdToken } from '@/lib/ai/auth'
import { checkRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const bodySchema = z.object({
  name: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80).optional(),
  city: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().max(1000).optional(),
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
  if (!caller) {
    return NextResponse.json({ error: 'Sign in required.' }, { status: 401 })
  }
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      { error: 'AI listing generation is not configured yet.' },
      { status: 503 }
    )
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid request.', details: parsed.error.flatten() },
      { status: 400 }
    )
  }
  const { name, category, city, description } = parsed.data

  try {
    const ai = getGeminiClient()
    const prompt =
      `Generate an SEO listing for this business. Business name: ${name}.` +
      (category ? ` Category: ${category}.` : '') +
      (city ? ` City: ${city}.` : '') +
      (description ? ` Owner's description: ${description}.` : '') +
      ` Return exactly: seoTitle (10-70 chars), description (40-600 chars), ` +
      `metaDescription (40-160 chars), exactly 5 keywords, suggestedCategory.`
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: listingJsonSchema,
      },
    })
    const json = JSON.parse(res.text ?? '{}')
    const validated = listingSchema.safeParse(json)
    if (!validated.success) {
      return NextResponse.json(
        { error: 'The AI response did not pass validation. Try again.' },
        { status: 502 }
      )
    }
    return NextResponse.json({ result: validated.data })
  } catch {
    return NextResponse.json(
      { error: 'Listing generation failed. Try again.' },
      { status: 502 }
    )
  }
}
