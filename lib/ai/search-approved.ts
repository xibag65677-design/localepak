// ============================================================
// LocalePak — AI agent: approved-only business search (STAGED)
// ------------------------------------------------------------
// Day 5 function calling: the ONE tool Gemini may ever call.
// Reads Firestore with the Web SDK from the server (same pattern
// as lib/public-listings.ts), approved listings ONLY
// (status == 'approved'), public fields only, max 20 rows.
// Fail-soft: unreachable/denied Firestore returns [] — the
// agent then says it has no information instead of inventing
// a business. Pending, rejected and private listings are never
// returned. Payment proofs are never read here.
// ============================================================

import { db, isDummyFirebase } from '@/lib/firebase'
import { collection, query, where, limit, getDocs } from 'firebase/firestore'
import { Type } from '@google/genai'

export type ApprovedBusiness = {
  id: string
  name: string
  slug: string
  category: string
  city: string
  phone: string
  description: string
}

export const searchArgsSchema = {
  city: { type: 'string', minLength: 2, maxLength: 80 },
  category: { type: 'string', minLength: 2, maxLength: 80 },
} as const

/** Gemini function declaration for search_approved_businesses. */
export const searchBusinessesTool = {
  name: 'search_approved_businesses',
  description:
    'Search for approved businesses in the LocalePak directory by city and category. Returns approved listings only.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      city: {
        type: Type.STRING,
        description: 'City to search in, e.g. Lahore',
      },
      category: {
        type: Type.STRING,
        description: 'Business category, e.g. home-services',
      },
    },
    required: ['city', 'category'],
  },
}

export async function searchApprovedBusinesses(args: {
  city: string
  category: string
}): Promise<ApprovedBusiness[]> {
  const city = String(args.city ?? '').trim()
  const category = String(args.category ?? '').trim()
  if (city.length < 2 || city.length > 80) return []
  if (category.length < 2 || category.length > 80) return []
  if (isDummyFirebase) return []

  try {
    const q = query(
      collection(db, 'businesses'),
      where('status', '==', 'approved'),
      where('category', '==', category),
      where('city', '==', city),
      limit(20)
    )
    const snap = await getDocs(q)
    return snap.docs.map((doc) => {
      const d = doc.data() as Record<string, unknown>
      return {
        id: doc.id,
        name: String(d.name ?? ''),
        slug: String(d.slug ?? ''),
        category: String(d.category ?? ''),
        city: String(d.city ?? ''),
        phone: String(d.phone ?? ''),
        description: String(d.description ?? ''),
      }
    })
  } catch {
    return []
  }
}
