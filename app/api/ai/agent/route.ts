// ============================================================
// POST /api/ai/agent — function-calling agent (STAGED)
// ------------------------------------------------------------
// Day 5 function calling as a Next.js API route: Gemini may call
// exactly ONE tool, search_approved_businesses (approved listings
// only — see lib/ai/search-approved.ts). The app validates the
// args, executes the search, sends the result back, and Gemini
// answers in plain words. Gemini never executes our code and
// never sees pending, rejected or private listings.
// Public read-only, rate-limited, server-side key only.
// ============================================================

import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { getGeminiClient, GEMINI_MODEL, isGeminiConfigured } from '@/lib/ai/gemini'
import {
  searchApprovedBusinesses,
  searchBusinessesTool,
} from '@/lib/ai/search-approved'
import { checkRateLimit, getClientIp, RATE_LIMITS } from '@/lib/rate-limit'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const bodySchema = z.object({
  prompt: z.string().trim().min(2).max(500),
})

const toolRegistry = {
  search_approved_businesses: searchApprovedBusinesses,
} as const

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
      { error: 'The AI agent is not configured yet.' },
      { status: 503 }
    )
  }

  const parsed = bodySchema.safeParse(await req.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
  const { prompt } = parsed.data

  try {
    const ai = getGeminiClient()
    const contents: Array<{ role: string; parts: Array<Record<string, unknown>> }> = [
      { role: 'user', parts: [{ text: prompt }] },
    ]
    const first = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: { tools: [{ functionDeclarations: [searchBusinessesTool] }] },
    })
    const calls = first.functionCalls ?? []
    if (calls.length === 0) {
      return NextResponse.json({ result: first.text ?? '' })
    }

    const functionResponseParts: Array<Record<string, unknown>> = []
    for (const call of calls) {
      const fn = (toolRegistry as Record<string, unknown>)[call.name ?? '']
      if (typeof fn !== 'function') {
        // Unknown tool: refused, never executed.
        functionResponseParts.push({
          functionResponse: {
            name: call.name,
            response: { error: 'Unknown tool — not executed.' },
          },
        })
        continue
      }
      const args = (call.args ?? {}) as { city: string; category: string }
      const result = await (
        fn as (a: { city: string; category: string }) => Promise<unknown>
      )(args)
      functionResponseParts.push({
        functionResponse: { name: call.name, response: { result } },
      })
    }

    contents.push(first.candidates?.[0]?.content as never)
    contents.push({ role: 'user', parts: functionResponseParts })
    const final = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
    })
    return NextResponse.json({ result: final.text ?? '' })
  } catch {
    return NextResponse.json(
      { error: 'The agent request failed. Try again.' },
      { status: 502 }
    )
  }
}
