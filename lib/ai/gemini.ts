// ============================================================
// LocalePak — AI agent: server-only Gemini client (STAGED)
// ------------------------------------------------------------
// Server only — never import from a 'use client' file.
// The Gemini API key lives in the Vercel env var GEMINI_API_KEY
// (server-side only, NEVER NEXT_PUBLIC_*) and is set when the
// agent goes live. This module throws a clear 503-style error
// when the key is missing instead of failing obscurely.
//
// Model: GEMINI_MODEL env override, default gemini-3.5-flash-lite.
// Live-tested 2026-11-19: gemini-3.8-flash (the lesson default)
// is overloaded and times out on the free key; gemini-2.5-flash
// and 2.5-flash-lite are retired for new users (404). 3.5-flash
// and 3.5-flash-lite answer fast.
// ============================================================

import { GoogleGenAI } from '@google/genai'

export const GEMINI_MODEL =
  process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured (Vercel env, server-side only)'
    )
  }
  return new GoogleGenAI({ apiKey })
}

/** True when the agent can run at all (key present). */
export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY)
}
