# AI Agent — Site Integration Pack (STAGED, not live)

Built from the ChatGPT "AI Agent Strategy" chat (Days 1–7; full lessons
Day 1, 2, 5, 6 — Day 3/4/7 are previews/recaps only in that chat).
Proven in the separate test build `~/workspace/localepak-ai-agent/project-01/`
before staging here: offline 12/12 (Day 4+5) + 13/13 (RAG) + 13/13 (Admin)
+ 10/10 (LangGraph workflow); live Gemini tests all pass
(gemini-3.5-flash-lite; gemini-3.8-flash is overloaded, 2.5-flash retired).

## What is staged here

- `lib/ai/gemini.ts` — server-only Gemini client (GEMINI_API_KEY, never NEXT_PUBLIC_).
- `lib/ai/listing-schema.ts` — Day 4 Zod schema + hand-written JSON Schema.
- `lib/ai/search-approved.ts` — Day 5 tool: approved-only Firestore search, public fields only.
- `lib/ai/rag.ts` — Customer Support RAG: approved-only retrieval + site FAQs, grounded answers.
- `lib/ai/admin-recommend.ts` — Project 02: deterministic duplicate/spam/incomplete checks, recommendation only.
- `lib/ai/auth.ts` — Firebase ID-token verification via Google tokeninfo; admin UID gate.
- `app/api/ai/generate-listing/route.ts` — POST, signed-in owner, returns a Zod-validated SEO listing (never saves it).
- `app/api/ai/agent/route.ts` — POST, public read-only, Gemini function calling with the one approved-only tool.
- `app/api/ai/support/route.ts` — POST, public, RAG answers; admin topics routed to a human.
- `app/api/ai/admin-review/route.ts` — POST, admin-only (AI_ADMIN_UID), recommendation + optional Gemini briefing.
- `lib/rate-limit.ts` — added `ai` preset: 10 req/min per IP on /api/ai/*.

## To go live (only with the owner's go-ahead, with the Nov 21 push)

1. Vercel env (Production, server-side only): `GEMINI_API_KEY` (free Google AI Studio key),
   `AI_ADMIN_UID` (the admin UID), optional `GEMINI_MODEL` (default gemini-3.5-flash-lite).
2. `npm install` (already done locally — @google/genai ^3.6.1 is in package.json + lock).
3. Deploy. Then test live: generate-listing (signed in), agent search, support Q&A,
   admin-review (admin token). The old `/api/smarttalk/chat` route is untouched
   except its stale system-prompt claims (see below).

## Known gaps / deviations (do not present as done)

- **Zod 3 vs lesson's Zod 4:** this tree pins zod ^3.24.1, which has no native
  JSON-Schema conversion — the JSON Schema in listing-schema.ts is hand-written
  and must be kept in sync with the Zod schema.
- **Supervisor keyword routing:** the Day 6 lesson routes on keywords, so any
  question containing "listing" (e.g. "how much does a listing cost?") goes to
  the Listing Assistant instead of Support. The staged routes avoid this by
  being separate endpoints; a single supervisor endpoint should classify
  with the model instead of keywords.
- **RAG is token-overlap, not vector search:** Day 7's Firestore Vector Search
  needs an embeddings step and is not implemented.
- **SmartTalk prompt:** the existing `/api/smarttalk/chat` system prompt said
  listings publish "within 1-2 hours" and "no hidden fees" — corrected in this
  pack to "reviewed by an admin and published after approval" and the free +
  paid fast-track wording. That route still uses OpenAI, not Gemini.
- **Admin verification** uses Google's tokeninfo endpoint (no firebase-admin
  dependency). AI_ADMIN_UID unset => admin route refuses every call.
