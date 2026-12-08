// ============================================================
// LocalePak — AI agent: listing schema (STAGED)
// ------------------------------------------------------------
// Day 4 structured outputs: one Zod schema is the single source
// of truth for a generated listing; the JSON Schema handed to
// Gemini is written out by hand to match it exactly.
//
// DEVIATION from the lesson: the lesson uses Zod 4, whose
// z.toJSONSchema() converts a schema natively. This tree pins
// zod ^3.24.1, which has no native conversion, so the JSON
// Schema below is hand-written. Keep the two in sync: every
// field, length limit and the exactly-5-keywords rule must match.
// ============================================================

import { z } from 'zod'

export const listingSchema = z.object({
  seoTitle: z
    .string()
    .min(10, 'SEO title too short')
    .max(70, 'SEO title too long'),
  description: z
    .string()
    .min(40, 'Description too short')
    .max(600, 'Description too long'),
  metaDescription: z
    .string()
    .min(40, 'Meta description too short')
    .max(160, 'Meta description too long'),
  keywords: z
    .array(z.string().min(2).max(40))
    .length(5, 'Exactly 5 keywords are required'),
  suggestedCategory: z.string().min(2).max(60),
})

export type GeneratedListing = z.infer<typeof listingSchema>

/** Hand-written JSON Schema — must mirror listingSchema exactly. */
export const listingJsonSchema = {
  type: 'object',
  properties: {
    seoTitle: { type: 'string', minLength: 10, maxLength: 70 },
    description: { type: 'string', minLength: 40, maxLength: 600 },
    metaDescription: { type: 'string', minLength: 40, maxLength: 160 },
    keywords: {
      type: 'array',
      items: { type: 'string', minLength: 2, maxLength: 40 },
      minItems: 5,
      maxItems: 5,
    },
    suggestedCategory: { type: 'string', minLength: 2, maxLength: 60 },
  },
  required: [
    'seoTitle',
    'description',
    'metaDescription',
    'keywords',
    'suggestedCategory',
  ],
  additionalProperties: false,
} as const
