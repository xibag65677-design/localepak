import { NextResponse, type NextRequest } from 'next/server'

/**
 * Edge bot-block — stops bad bots BEFORE a page renders.
 * -------------------------------------------------------
 * Why it exists (2026-12-06, owner order): LocalePak burned
 * 168,662 / 200,000 monthly Runtime Cache (ISR) write units on
 * Vercel Hobby, almost all of it from bots hammering random
 * non-existent page URLs — every unique URL renders and caches
 * a 404 page, which costs 1 write unit. A 403 from middleware
 * never reaches the page, so it costs 0 writes and 0 invocations
 * for that render.
 *
 * What is blocked (pages only — /api stays open, see below):
 * - Empty / missing user-agent (never a real browser, never Googlebot).
 * - Generic HTTP-library user-agents (curl, wget, python, Go, Java,
 *   Apache-HttpClient, OkHttp, Scrapy, ...): scripts, not browsers.
 * - Known aggressive scrapers that ignore robots.txt (BLEXBot,
 *   MJ12bot, DotBot, Bytespider, ...).
 *
 * What is deliberately NOT blocked:
 * - Googlebot, Bingbot and other search crawlers (they index the site).
 * - AI agents / agentic fetchers (GPTBot, ClaudeBot, ...): the owner
 *   decided 2026-11-27 to keep them allowed for the PageSpeed Agentic
 *   check — re-blocking them would cost that score. Do not add them
 *   here without the owner's say-so.
 * - /api/* routes: the public v1 API + MCP server are advertised in
 *   llms.txt and /docs for agents to fetch; middleware does not run
 *   on them (see config.matcher).
 *
 * If writes keep climbing after this ships, the hammer is likely
 * using spoofed browser user-agents — check Vercel Logs /
 * Observability for the real user-agents before tightening further.
 */
const BLOCKED_UA_SUBSTRINGS = [
  // Generic HTTP libraries / scripts (never a browser).
  'curl',
  'wget',
  'python-requests',
  'python-urllib',
  'urllib',
  'go-http-client',
  'java/',
  'apache-httpclient',
  'okhttp',
  'libwww-perl',
  'scrapy',
  'httpclient',
  'php/',
  // Known aggressive scrapers that ignore robots.txt.
  'blexbot',
  'mj12bot',
  'dotbot',
  'bytespider',
  'aspspider',
  'aspiegelbot',
]

function isBadBot(userAgent: string | null): boolean {
  if (!userAgent || userAgent.trim() === '') return true
  const ua = userAgent.toLowerCase()
  return BLOCKED_UA_SUBSTRINGS.some((bad) => ua.includes(bad))
}

export function middleware(request: NextRequest) {
  if (isBadBot(request.headers.get('user-agent'))) {
    return new NextResponse('Forbidden', { status: 403 })
  }
  return NextResponse.next()
}

export const config = {
  // Every page route, but not API routes (public API stays open),
  // not Next.js internals, and not static assets.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js|woff|woff2|ttf|otf|xml|txt)$).*)',
  ],
}
