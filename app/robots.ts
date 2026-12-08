import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Agentic Browsing (2026-11-27): AI agents / agentic fetchers MUST
        // be allowed — blocking them fails the PageSpeed Agentic check.
        // The Nov 2026 CDN burn that motivated the old blanket AI block
        // came from bot-hit 404s + /api hammering, much of which ignores
        // robots.txt anyway, so the block cost the Agentic score while
        // only partly helping the CDN. TRADEOFF, flag for the owner: if
        // the CDN burn returns, re-blocking AI agents will cost the
        // Agentic score again — do not re-block silently.
        // Only pure SEO/commercial crawlers (no agentic role) stay blocked.
        userAgent: [
          'SemrushBot',
          'AhrefsBot',
          'Amazonbot',
          'ExaSearchBot',
        ],
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: [
          '/',
          // Public read-only API + MCP server, advertised in llms.txt
          // and /docs — compliant agents must be able to fetch them.
          '/api/mcp',
          '/api/v1/',
          '/api/v1/*',
        ],
        disallow: [
          '/admin',
          '/admin/*',
          '/api/*',
          '/login',
          '/login/*',
          '/register',
          '/register/*',
          '/dashboard',
          '/dashboard/*',
          '/business-dashboard',
          '/business-dashboard/*',
          // Internal seed route: public seed URLs stay /business/<slug>
          // (rewritten, so crawlers see only that URL). The direct
          // /seed-business/<slug> URL must never be indexed as a second copy.
          '/seed-business',
          '/seed-business/*',
        ],
      },
    ],
    sitemap: 'https://www.localepak.com/sitemap.xml',
  }
}
