// ============================================================
// LocalePak — AI agent: Customer Support RAG (STAGED)
// ------------------------------------------------------------
// Day 7 topic (the lesson itself is only a preview in the
// ChatGPT chat; this implements the same contract the separate
// Project 01 test build proved live 2026-11-19):
// approved-only retrieval, grounded answers, no invention.
// Retrieval is token-overlap over approved Firestore listings
// plus the site FAQs — NOT vector search (Firestore Vector
// Search is a Day 7 follow-up, needs an embeddings step).
// Payment-proof / approve / reject / delete topics are routed
// to a human admin, never answered by the agent.
// ============================================================

import { searchApprovedBusinesses } from './search-approved'
import type { ApprovedBusiness } from './search-approved'

export const SITE_FAQS = [
  {
    id: 'faq-submit',
    question: 'How do I submit my business?',
    answer:
      'Register an account on localepak.com, then add your business from your dashboard. Fill in the business name, city, category, phone and description, then submit it for review.',
  },
  {
    id: 'faq-pricing',
    question: 'How much does a listing cost?',
    answer:
      'Listing on LocalePak is free. Free listings are approved in batches of 10 per 90-day cycle; when the free quota for a cycle is full, you pay first and then submit. Paid fast-track options (Basic PKR 99, Premium PKR 199, Featured PKR 299) are shown on the payment screen only. Payment is made through Easypaisa or JazzCash and you upload a payment screenshot as proof.',
  },
  {
    id: 'faq-approval',
    question: 'How does approval work?',
    answer:
      'Every submitted listing is reviewed by an admin. Approved listings go public on the site; if something is missing or wrong, the listing is rejected and you can fix it and resubmit.',
  },
  {
    id: 'faq-payment-proof',
    question: 'How do I prove I paid?',
    answer:
      'After paying, upload a screenshot of your payment on the payment screen. An admin verifies the proof before approving the listing.',
  },
  {
    id: 'faq-contact',
    question: 'How do I contact Localepak?',
    answer:
      'Email support@localepak.com or call the helpline +92 334 563 6230.',
  },
] as const

const ADMIN_TOPICS = [
  'payment proof',
  'approve',
  'reject',
  'delete',
  'verify my payment',
  'verification',
]

export function isAdminTopic(question: string): boolean {
  const q = question.toLowerCase()
  return ADMIN_TOPICS.some((t) => q.includes(t))
}

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2)
}

function overlapScore(queryTokens: string[], docText: string): number {
  const docTokens = new Set(tokens(docText))
  let score = 0
  for (const t of new Set(queryTokens)) {
    if (docTokens.has(t)) score += 1
  }
  return score
}

export type RagContext = {
  businesses: ApprovedBusiness[]
  faqs: Array<(typeof SITE_FAQS)[number]>
}

/** Retrieve approved listings + FAQs for a question. Approved-only.
 * The caller (support route) asks Gemini for city/category search
 * args first via function calling and passes them here; without
 * args only FAQs are returned, never a guessed listing. */
export async function retrieveContext(
  question: string,
  args?: { city: string; category: string }
): Promise<RagContext> {
  const qTokens = tokens(question)
  const faqs = [...SITE_FAQS]
    .map((faq) => ({
      faq,
      score: overlapScore(qTokens, `${faq.question} ${faq.answer}`),
    }))
    .filter((f) => f.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((f) => f.faq)

  const businesses = args
    ? await searchApprovedBusinesses(args)
    : []

  return { businesses, faqs }
}

export function formatContext(ctx: RagContext): string {
  if (ctx.businesses.length === 0 && ctx.faqs.length === 0) {
    return '(no matching approved listings or FAQs found)'
  }
  const lines: string[] = []
  for (const b of ctx.businesses) {
    lines.push(
      `- ${b.name} (${b.category}, ${b.city}): ${b.description} Phone: ${b.phone}.`
    )
  }
  for (const f of ctx.faqs) {
    lines.push(`- FAQ: ${f.question} — ${f.answer}`)
  }
  return lines.join('\n')
}

export const RAG_SYSTEM_INSTRUCTION = `You are the LocalePak customer support assistant.
Answer ONLY from the context below. Every fact in your answer must come
from that context. If the context does not contain the answer, say you
do not have that information and suggest emailing support@localepak.com.
Never invent a business, phone number, price, address or opening hour.
Never mention pending, unapproved or private data. Say the information
was "checked", never "verified" — nothing was verified, only checked.`

export async function searchForRag(args: {
  city: string
  category: string
}): Promise<ApprovedBusiness[]> {
  return searchApprovedBusinesses(args)
}
