// ============================================================
// LocalePak — keyword overrides for on-page SEO
// ------------------------------------------------------------
// Source: ~/workspace/localepak-keywords/gap-map-2026-11-17.csv
// (464 mapped keywords, validated 2026-11-17).
//
// Only pages that actually exist AND are indexable are listed
// here: the combo must have at least one seed business (empty
// combos are noindex + out of the sitemap), the city must be in
// lib/data CITIES, and the category must be one of the 24 real
// categories. Brand / navigational queries (e.g. 'asia hotel
// lahore', 'imtiaz book depot lahore') and route queries (e.g.
// 'karachi to quetta goods transport') were NOT placed — a
// category page H1 must not pretend to be a single business.
// Textile keywords were remapped to 'manufacturing', but the
// Karachi/Lahore manufacturing combos have no seed business
// yet, so they stay unplaced until a real listing exists.
//
// Rules for adding an entry:
// - title: max 65 chars. description: 150-160 chars.
// - Use the exact keyword phrase once in title, once in
//   description, once in the H1, and at most once in the
//   hero intro. No invented stats, counts or claims.
// - The 'keyword' field is the gap keyword this page targets.
// ============================================================

export type KeywordOverride = {
  /** Gap keyword this page targets (exact phrase from the map). */
  keyword: string
  /** <title> — max 65 chars. */
  title: string
  /** meta description — 150-160 chars. */
  description: string
  /** Page H1. */
  h1: string
  /** Hero intro paragraph (keyword used once, naturally). */
  heroIntro: string
}

/**
 * City x category combo pages, keyed by `citySlug/categoryId`.
 * Wired into app/city/[slug]/[category]/page.tsx (title, meta,
 * H1, hero intro) and used as keyword anchor text on the city
 * page category grid and the combo page's own link sections.
 */
export const COMBO_KEYWORD_OVERRIDES: Record<string, KeywordOverride> = {
  'karachi/technology': {
    keyword: 'karachi software houses',
    title: 'Software Houses in Karachi: Contacts & Services | LocalePak',
    description:
      'Find software houses in Karachi — compare IT companies, call centers and web developers, check contact details and call or WhatsApp providers directly.',
    h1: 'Software Houses in Karachi',
    heroIntro:
      "Karachi's software houses, call centers and IT companies — browse approved technology businesses listed in Karachi, compare services and contact providers directly by phone or WhatsApp.",
  },
  'lahore/technology': {
    keyword: 'call centers in lahore',
    title: 'Call Centers in Lahore: Contacts & Services | LocalePak',
    description:
      'Find call centers in Lahore — compare BPO companies, support centers and outsourcing firms, check contact details and call or WhatsApp providers directly.',
    h1: 'Call Centers in Lahore',
    heroIntro:
      'Call centers in Lahore — browse approved technology and BPO businesses listed in Lahore, compare services and contact providers directly by phone or WhatsApp.',
  },
  'karachi/healthcare': {
    keyword: 'karachi pharma companies',
    title: 'Pharmaceutical Companies in Karachi | LocalePak',
    description:
      'Find pharma companies in Karachi — pharmaceutical manufacturers, distributors and medicine suppliers with contact details to call or WhatsApp directly.',
    h1: 'Pharmaceutical Companies in Karachi',
    heroIntro:
      'Pharma companies in Karachi — browse approved healthcare and pharmaceutical businesses listed in Karachi, compare suppliers and contact providers directly by phone or WhatsApp.',
  },
  'lahore/healthcare': {
    keyword: 'lahore pharma companies',
    title: 'Pharmaceutical Companies in Lahore | LocalePak',
    description:
      'Find pharma and medicine companies in Lahore — pharmaceutical manufacturers, distributors and suppliers with contact details to call or WhatsApp directly.',
    h1: 'Pharmaceutical Companies in Lahore',
    heroIntro:
      'Pharma companies in Lahore — browse approved healthcare and pharmaceutical businesses listed in Lahore, compare medicine suppliers and contact providers directly.',
  },
  'faisalabad/technology': {
    keyword: 'faisalabad software house',
    title: 'Software Houses in Faisalabad | LocalePak',
    description:
      'Find software houses in Faisalabad — compare software companies, IT firms and web developers, check contact details and call or WhatsApp providers directly.',
    h1: 'Software Houses in Faisalabad',
    heroIntro:
      'Software houses in Faisalabad — browse approved technology businesses listed in Faisalabad, compare services and contact providers directly by phone or WhatsApp.',
  },
  'lahore/retail': {
    keyword: 'traders in lahore',
    title: 'Traders in Lahore: Contacts & Services | LocalePak',
    description:
      'Find traders in Lahore — wholesale stores, hardware shops and retail suppliers with contact details to call or WhatsApp providers directly on LocalePak.',
    h1: 'Traders in Lahore',
    heroIntro:
      'Traders in Lahore — browse approved retail and wholesale businesses listed in Lahore, compare shops and suppliers and contact them directly by phone or WhatsApp.',
  },
  'karachi/restaurants': {
    keyword: 'food companies in karachi',
    title: 'Food Companies in Karachi | LocalePak',
    description:
      'Find food companies in Karachi — restaurants, caterers and food suppliers. Check contact details and call or WhatsApp providers directly on LocalePak.',
    h1: 'Food Companies in Karachi',
    heroIntro:
      'Food companies in Karachi — browse approved restaurants and food businesses listed in Karachi, compare menus and services and contact providers directly.',
  },
  'islamabad/technology': {
    keyword: 'best call centers in islamabad',
    title: 'Call Centers in Islamabad | LocalePak',
    description:
      'Find call centers in Islamabad — compare BPO companies, support centers and outsourcing firms, check contact details and call or WhatsApp providers directly.',
    h1: 'Call Centers in Islamabad',
    heroIntro:
      'Call centers in Islamabad — browse approved technology and BPO businesses listed in Islamabad, compare services and contact providers directly.',
  },
  'peshawar/healthcare': {
    keyword: 'mineral testing laboratory peshawar',
    title: 'Mineral Testing Laboratory in Peshawar | LocalePak',
    description:
      'Find a mineral testing laboratory in Peshawar — healthcare and diagnostic labs with contact details to call or WhatsApp providers directly on LocalePak.',
    h1: 'Mineral Testing Laboratory in Peshawar',
    heroIntro:
      'Mineral testing laboratories in Peshawar — browse approved healthcare and diagnostic labs listed in Peshawar and contact providers directly by phone or WhatsApp.',
  },
  'lahore/printing': {
    keyword: 'printing companies in lahore',
    title: 'Printing Companies in Lahore | LocalePak',
    description:
      'Find printing companies in Lahore — offset printing, packaging and signage firms with contact details to call or WhatsApp providers directly on LocalePak.',
    h1: 'Printing Companies in Lahore',
    heroIntro:
      'Printing companies in Lahore — browse approved printing and packaging businesses listed in Lahore, compare services and contact providers directly.',
  },
}

/**
 * City pages, keyed by city slug. Wired into
 * app/city/[slug]/page.tsx (title, meta, H1, hero intro).
 * The H1 stays the generic "Businesses in {city}" except where
 * the gap keyword itself is the better heading (Peshawar).
 */
export const CITY_KEYWORD_OVERRIDES: Record<string, KeywordOverride> = {
  karachi: {
    keyword: 'businesses in karachi',
    title: 'Businesses in Karachi – Find Companies & Contacts | LocalePak',
    description:
      'Find businesses in Karachi — IT companies, pharma suppliers, restaurants and local services with contact details to call or WhatsApp directly on LocalePak.',
    h1: 'Businesses in Karachi',
    heroIntro:
      'Businesses in Karachi — browse IT companies, pharmaceutical suppliers, restaurants and local services across Karachi, compare options and contact providers directly by phone or WhatsApp.',
  },
  lahore: {
    keyword: 'company in lahore',
    title: 'Businesses & Companies in Lahore – Contacts | LocalePak',
    description:
      'Find companies and businesses in Lahore — software houses, call centers, pharma suppliers and local services with contacts to call or WhatsApp directly.',
    h1: 'Businesses in Lahore',
    heroIntro:
      'Companies in Lahore — browse software houses, call centers, traders and local services across Lahore, compare options and contact providers directly by phone or WhatsApp.',
  },
  islamabad: {
    keyword: 'it companies in islamabad',
    title: 'Businesses in Islamabad – IT Companies & Services | LocalePak',
    description:
      'Find IT companies in Islamabad and browse all local businesses — compare services, check contact details and call or WhatsApp providers directly on LocalePak.',
    h1: 'Businesses in Islamabad',
    heroIntro:
      'IT companies in Islamabad — browse technology firms and all local businesses across Islamabad, compare services and contact providers directly by phone or WhatsApp.',
  },
  rawalpindi: {
    keyword: 'it companies in rawalpindi',
    title: 'Businesses in Rawalpindi – IT Companies & Services | LocalePak',
    description:
      'Find IT companies in Rawalpindi and browse all local businesses — compare services, check contact details and call or WhatsApp providers directly on LocalePak.',
    h1: 'Businesses in Rawalpindi',
    heroIntro:
      'IT companies in Rawalpindi — browse technology firms and all local businesses across Rawalpindi, compare services and contact providers directly by phone or WhatsApp.',
  },
  multan: {
    keyword: 'multan industrial estate companies list',
    title: 'Businesses in Multan – Companies & Services | LocalePak',
    description:
      'Browse businesses and companies in Multan — compare local services in Multan, check contact details and call or WhatsApp providers directly on LocalePak.',
    h1: 'Businesses in Multan',
    heroIntro:
      'Businesses in Multan — browse companies and local services across Multan, compare options and contact providers directly by phone or WhatsApp.',
  },
  peshawar: {
    keyword: 'companies in peshawar',
    title: 'Companies in Peshawar – Businesses & Services | LocalePak',
    description:
      'Find companies in Peshawar — IT firms and local businesses across Peshawar city, with contact details to call or WhatsApp providers directly on LocalePak.',
    h1: 'Companies in Peshawar',
    heroIntro:
      'Companies in Peshawar — browse IT companies and local services across Peshawar, compare options and contact providers directly by phone or WhatsApp.',
  },
}

export function getComboKeywordOverride(
  citySlug: string,
  categoryId: string
): KeywordOverride | null {
  return COMBO_KEYWORD_OVERRIDES[`${citySlug.toLowerCase()}/${categoryId.toLowerCase()}`] || null
}

export function getCityKeywordOverride(citySlug: string): KeywordOverride | null {
  return CITY_KEYWORD_OVERRIDES[citySlug.toLowerCase()] || null
}
