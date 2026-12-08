import type { Metadata } from 'next'
import Script from 'next/script'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import ClientProviders from '@/components/client-providers'
import ProtectionGuard from '@/components/protection-guard'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'
import { founderPersonSchema, organizationSchema } from '@/lib/organization-schema'

// Google Analytics measurement ID, owner-supplied 2026-10-25. Defined
// once and referenced by both the loader URL and the gtag config call, so
// the tag exists in exactly one place (one Google tag per page).
const GA_MEASUREMENT_ID = 'G-77B4J5JX5F'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: "Pakistan Business Directory – Find & List Businesses Free | LocalePak",
  description: "LocalePak — Pakistan business directory. Find businesses by city and category, or list yours from PKR 99 with a public profile page Google can read.",
  metadataBase: new URL('https://www.localepak.com'),
  keywords: [
    'business directory Pakistan',
    'businesses in Pakistan',
    'list business free',
    'companies in Pakistan',
    'local services Pakistan',
    'free business listing Pakistan',
    'LocalePak'
  ],
  icons: {
    icon: [{ url: '/favicon.png', sizes: 'any' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: "Pakistan Business Directory – Find & List Businesses Free | LocalePak",
    description: "LocalePak — Pakistan business directory. Find businesses by city and category, or list yours from PKR 99 with a public profile page Google can read.",
    url: 'https://www.localepak.com/',
    siteName: 'LocalePak',
    locale: 'en_PK',
    type: 'website',
    images: ['https://www.localepak.com/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Pakistan Business Directory – Find & List Businesses Free | LocalePak",
    description: "LocalePak — Pakistan business directory. Find businesses by city and category, or list yours from PKR 99 with a public profile page Google can read.",
    images: ['https://www.localepak.com/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'DD7RD57EpgiMi0ae0M6aae43iW9lzFTUZdVWRWyqeaM',
    other: {
      'msvalidate.01': '207473D434A6B2FA4E2217EFA3CB53DB',
    },
  },
  other: {
    'google-adsense-account': 'ca-pub-3418181778567170',
  },
}

export const viewport = { width: 'device-width', initialScale: 1 }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'LocalePak',
    url: 'https://www.localepak.com/',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.localepak.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  }

  // Canonical Organization + founder Person nodes live in
  // lib/organization-schema.ts so every page references one entity.

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        {/*
          Google tag (gtag.js) — owner-supplied; lazyOnload so analytics
          never competes with the first paint on mobile. The loader and
          the config share the lazyOnload strategy, so they run in order
          after the page loads; pageviews are still recorded.
        */}
        <Script
          id="gtag-loader"
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Script id="gtag-config" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
        {/*
          Google AdSense — owner-supplied 2026-12-08 (ca-pub-3418181778567170).
          Verification + ad loader; afterInteractive so it never blocks
          first paint on mobile.
        */}
        <Script
          id="adsense-loader"
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3418181778567170"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="help" href="/llms.txt" type="text/plain" title="LLM Context" />
        {/* Admin PWA manifest — the installed app opens directly to /admin. */}
        <link rel="manifest" href="/manifest.webmanifest" />
        {/* Capture beforeinstallprompt before React hydrates, so the
            Install App button never misses the one-time event on mobile. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__deferredInstallPrompt=e;window.dispatchEvent(new Event('bip-ready'));});`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, founderPersonSchema, websiteSchema]) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#09090B] pb-16 md:pb-0 min-h-screen selection:bg-emerald-600 selection:text-white">
        {children}
        <ProtectionGuard />
        <ClientProviders />
        <ServiceWorkerRegister />
        <Script id="ms-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","z22cr0frhy");`}
        </Script>
      </body>
    </html>
  )
}
