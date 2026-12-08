// ============================================================
// POST /api/ai/support — Customer Support RAG (STAGED)
// ------------------------------------------------------------
// Day 7 topic (lesson is only a preview in the ChatGPT chat):
// answers visitor questions ONLY from approved listings +
// site FAQs. Approved-only retrieval, grounded generation, no
// invention — if the context has no answer, it says so and
// points to support@localepak.com. Payment-proof / approve /
// reject / delete topics are routed to a human admin, never
// answered by the agent. Public, rate-limited, server key only.
// ============================================================

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getGeminiClient, GEMINI_MODEL, isGeminiConfigured } from '@/lib/ai/gemini'
import {
  RAG_SYSTEM_INSTRUCTION,
  formatContext,
  isAdminTopic,
  retrieveContext,
  searchForRag,
} from '@/lib/ai/rag'
import { searchBusinessesTool } from '@/lib/ai/search-approved'
import { checkRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const bodySchema = z.object({
  question: z.string().trim().min(2).max(500),
})

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(`ai:${getClientIp(req)}`, RATE_LIMITS.ai)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Try again in a minute.' },
      { status: 429 }
    )
  }
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      { error: 'Customer support AI is not configured yet.' },
      { status: 503 }
    )
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const { question } = parsed.data

  if (isAdminTopic(question)) {
    return NextResponse.json({
      result:
        'That needs a human admin to decide. Please email support@localepak.com and the admin will help you.',
      routedToHuman: true,
    })
  }

  try {
    const ai = getGeminiClient()
    // Step 1: let Gemini pick search args (city/category) if the
    // question is about finding a business; otherwise FAQ-only.
    let args: { city: string; category: string } | undefined
    const probe = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `The user asks: "${question}". If this question is about finding a business in a city and category, call search_approved_businesses with the city and category. Otherwise answer without a tool call.`,
      config: { tools: [{ functionDeclarations: [searchBusinessesTool] }] },
    })
    const call = probe.functionCalls?.[0]
    if (call?.name === 'search_approved_businesses') {
      const a = (call.args ?? {}) as { city: string; category: string }
      if (a.city && a.category) args = { city: a.city, category: a.category }
    }

    const ctx = await retrieveContext(question, args)
    const contextText = formatContext(ctx)
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `${RAG_SYSTEM_INSTRUCTION}\n\nContext:\n${contextText}\n\nQuestion: ${question}`,
    })
    return NextResponse.json({ result: res.text ?? '' })
  } catch {
    return NextResponse.json(
      { error: 'The support request failed. Try again.' },
      { status: 502 }
    )
  }
}
