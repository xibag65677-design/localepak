import { NextResponse } from 'next/server'

export const dynamic = 'force-static'
export const revalidate = 604800

// Inline content: Cloudflare Workers has no filesystem to read
// public/ads.txt from at runtime. Keep in sync with public/ads.txt.
const content = ''

export async function GET() {
  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
