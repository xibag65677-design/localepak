// DRAFT — HBL (Habib Bank Limited) static contact page for LocalePak (not yet placed).
// Place at: ~/workspace/localepak-newrepo/app/hbl-bank/page.tsx
// (mirror of app/bank-al-habib/page.tsx, same layout; facts verified from
// hbl.com only — see ~/workspace/bank-research/hbl-bank-research-2026-12-06.md:
// helpline 111-111-425 (24/7 Phone Banking, every HBL Key Fact Sheet),
// +92-21-111-111-425 from abroad, customer.care@hbl.com (inquiries),
// customer.complaints@hbl.com (complaints), Complaint Management Unit 9th
// Floor HBL Plaza I.I. Chundrigar Road Karachi, head office Habib Bank Plaza
// I.I. Chundrigar Road Karachi, 1,768 branches / 2,345 ATMs per SBP 30 Jun 2026.
// Product helplines as listed on HBL's Customer Assistance page (Konnect
// 111-425-111 also confirmed directly on hbl.com Konnect FAQs).
// SMS-to-4250 and WhatsApp Banking DELIBERATELY OMITTED — confirmed only via
// a third-party summary in the research check, not on hbl.com itself.
// bio.verify@hbl.com NOT printed (reactivation-only). HBL Tower Clifton NOT
// printed as head office. Branch figure is the SBP Jun 2026 figure, not
// 1,640 or 1,728.
// DIFFERENT ANGLE from the PakListings version (standing rule: same keyword
// on both directories gets different content + a different angle): this page
// is the helpline-first quick answer (24/7 helpline table, international
// number, product helplines, lost/stolen card block, locator link), while
// the PakListings page leads with complaints & escalation.
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.

import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Building2,
  Clock,
  ExternalLink,
  Headphones,
  Landmark,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// Static contact-information page for HBL (Habib Bank Limited — Pakistan's
// first commercial bank, established 1947, and its largest private-sector
// bank). No database read/write, no Firestore — all contact details below
// are verified from the official HBL website (hbl.com) only. Fourth page in
// the one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, Bank
// Alfalah, live 2026-12-05, and Bank Al Habib, live on PakListings
// 2026-12-06).

const TITLE = 'HBL Helpline 111-111-425 | Contact Number & Email'
const DESCRIPTION =
  'HBL helpline 111-111-425 (24/7 phone banking). Email customer.care@hbl.com. Head office Habib Bank Plaza, Karachi. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/hbl-bank'

export function generateMetadata(): Metadata {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
      canonical: CANONICAL,
    },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: CANONICAL,
      siteName: 'LocalePak',
      locale: 'en_PK',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: TITLE,
      description: DESCRIPTION,
    },
  }
}

const HBL_FAQS = [
  {
    question: 'What is the HBL helpline number?',
    answer:
      'The HBL helpline (24/7 Phone Banking) is 111-111-425, available 24 hours a day, 7 days a week. Within Pakistan dial 111-111-425; from Karachi dial 021 111-111-425. From outside Pakistan, dial +92 21 111-111-425. The helpline handles account queries, cards, complaints and customer care.',
  },
  {
    question: 'What is the HBL email address?',
    answer:
      'You can email HBL at customer.care@hbl.com for general enquiries and requests. For complaints, email customer.complaints@hbl.com.',
  },
  {
    question: 'Where is the HBL head office?',
    answer:
      'HBL’s head office is Habib Bank Plaza, I.I. Chundrigar Road, Karachi, Pakistan. Its Complaint Management Unit is on the 9th Floor of HBL Plaza on the same road.',
  },
  {
    question: 'How do I call HBL from abroad?',
    answer:
      'From outside Pakistan, dial +92 21 111-111-425 — the 111-111-425 short code does not connect internationally. The international helpline is staffed 24/7 like the domestic one.',
  },
  {
    question: 'How do I block a lost or stolen HBL card?',
    answer:
      'Call the HBL 24/7 Phone Banking helpline immediately on 111-111-425 (or +92 21 111-111-425 from abroad) to report the loss and block the card, or contact your branch during business hours.',
  },
  {
    question: 'How can I find an HBL branch near me?',
    answer:
      'HBL operates 1,768 branches and 2,345 ATMs in Pakistan (State Bank of Pakistan, 30 June 2026), with over 1,740 branches and 2,300+ ATMs globally serving 40 million+ clients. Use the branch and ATM locator on the official HBL website (hbl.com) to find the nearest branch or ATM.',
  },
]

const HBL_HELPLINES = [
  {
    service: 'Main helpline — 24/7 Phone Banking',
    number: '111-111-425',
    href: 'tel:+9221111111425',
    note: '021 111-111-425',
  },
  {
    service: 'International helpline',
    number: '+92 21 111-111-425',
    href: 'tel:+9221111111425',
    note: 'From abroad',
  },
  {
    service: 'Konnect helpline',
    number: '111-425-111',
    href: 'tel:+9221111425111',
    note: 'Branchless banking',
  },
  {
    service: 'Remittance helpline',
    number: '111-555-425',
    href: 'tel:+9221111555425',
    note: 'Home remittance',
  },
  {
    service: 'Prestige helpline',
    number: '111-666-425',
    href: 'tel:+9221111666425',
    note: 'Prestige clients',
  },
  {
    service: 'Premium helpline',
    number: '111-444-425',
    href: 'tel:+9221111444425',
    note: 'Premium clients',
  },
  {
    service: 'Merchant Acquisition helpline',
    number: '111-777-425',
    href: 'tel:+9221111777425',
    note: 'Merchants',
  },
]

export default function HblBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/hbl-bank/#webpage',
        url: 'https://www.localepak.com/hbl-bank',
        name: 'HBL Helpline 111-111-425 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.hbl.com/#bank' },
        mainEntity: { '@id': 'https://www.hbl.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.hbl.com/#bank',
        name: 'Habib Bank Limited',
        alternateName: 'HBL',
        description:
          'Habib Bank Limited (HBL) is Pakistan’s first commercial bank, established in 1947, and its largest private-sector bank, with 1,768 branches and 2,345 ATMs in Pakistan.',
        url: 'https://www.hbl.com',
        telephone: '+92-21-111-111-425',
        email: 'customer.care@hbl.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Habib Bank Plaza, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-111-425',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-425-111',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/hbl-bank/#faq',
        mainEntity: HBL_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.localepak.com/hbl-bank/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.localepak.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'HBL Bank',
            item: 'https://www.localepak.com/hbl-bank',
          },
        ],
      },
    ],
  }

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="bg-[#F4F7FC] text-[#0F172A] font-sans pb-16">
        {/* HERO SECTION */}
        <section className="bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white py-16 sm:py-20 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-emerald-400 mb-3">
              Pakistan&apos;s First Commercial Bank — Since 1947
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              HBL Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              HBL&apos;s 24/7 helpline, international number, product
              helplines, head office address and email — all official contact
              details in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111111425"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-111-425
              </a>
              <a
                href="mailto:customer.care@hbl.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email customer.care@hbl.com
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-111-425. From abroad, dial +92 21
              111-111-425.
            </p>
          </div>
        </section>

        {/* CONTACT METHODS GRID */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                HBL Contact Details
              </h2>
              <p className="mt-2 text-[#475569]">
                Official helpline, email and head office.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Helpline */}
              <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-lg">
                      24/7 Helpline (Phone Banking)
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Call centre — customer care &amp; complaints
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] mb-4">
                  <li>
                    <strong>Helpline:</strong>{' '}
                    <a href="tel:+9221111111425" className="text-[#059669] font-bold hover:underline">
                      111-111-425
                    </a>{' '}
                    <span className="text-[#64748B]">(021 111-111-425)</span>
                  </li>
                  <li>
                    <strong>From abroad:</strong>{' '}
                    <a href="tel:+9221111111425" className="text-[#059669] font-bold hover:underline">
                      +92 21 111-111-425
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#64748B]" />
                    Main helpline available 24 hours a day, 7 days a week
                  </li>
                </ul>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints are also handled through the 24/7 helpline, or
                  by email to customer.complaints@hbl.com (see below).
                </p>
              </div>

              {/* Email */}
              <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-lg">
                      Email Address
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      For general enquiries &amp; complaints
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>General email:</strong>{' '}
                  <a
                    href="mailto:customer.care@hbl.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    customer.care@hbl.com
                  </a>
                  <br />
                  <strong>Complaints email:</strong>{' '}
                  <a
                    href="mailto:customer.complaints@hbl.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    customer.complaints@hbl.com
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to HBL by email for general questions about accounts,
                  cards and services, or to register a complaint.
                </p>
              </div>

              {/* Head office */}
              <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-lg">
                      Head Office
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Habib Bank Plaza, Karachi
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  Habib Bank Plaza, I.I. Chundrigar Road, Karachi, Pakistan
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaint Management Unit: 9th Floor, HBL Plaza, I.I.
                  Chundrigar Road, Karachi.
                </p>
              </div>

              {/* Lost / stolen card */}
              <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-lg">
                      Lost or Stolen Card
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Block your card immediately
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  Call the HBL 24/7 Phone Banking helpline on{' '}
                  <a href="tel:+9221111111425" className="text-[#059669] font-bold hover:underline">
                    111-111-425
                  </a>{' '}
                  to report the loss and block the card.
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  You can also contact your branch during business hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ALL HELPLINES TABLE */}
        <section className="py-16 bg-[#ECFDF5] border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                All HBL Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need — the main helpline covers
                accounts, cards and complaints, day or night.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#D1FAE5] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#D1FAE5]">
                {HBL_HELPLINES.map((line) => (
                  <li
                    key={line.service}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Headphones className="w-5 h-5 text-[#059669] shrink-0" />
                      <div>
                        <p className="font-bold text-[#0F172A] text-sm sm:text-base">
                          {line.service}
                        </p>
                        <p className="text-xs text-[#64748B]">{line.note}</p>
                      </div>
                    </div>
                    <a
                      href={line.href}
                      className="text-[#059669] font-bold hover:underline text-sm sm:text-base sm:text-right"
                    >
                      {line.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-xs text-[#64748B] text-center max-w-2xl mx-auto leading-relaxed">
              The main helpline (111-111-425) is available 24 hours a day, 7
              days a week. Lost or stolen card? Call 111-111-425 immediately
              to block the card.
            </p>
          </div>
        </section>

        {/* BRANCH NETWORK / FIND A BRANCH */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Find an HBL Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                HBL operates <strong>1,768 branches and 2,345 ATMs</strong>{' '}
                in Pakistan (State Bank of Pakistan, 30 June 2026), with over
                1,740 branches and 2,300+ ATMs globally serving 40 million+
                clients. Use the branch and ATM locator on the official HBL
                website to find the nearest branch or ATM to you.
              </p>
              <a
                href="https://www.hbl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on hbl.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[#ECFDF5] border-b border-[#D1FAE5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-[#475569]">
                Quick answers about HBL&apos;s helpline, email, head office
                and branches.
              </p>
            </div>
            <div className="space-y-4">
              {HBL_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white border border-[#D1FAE5] rounded-2xl p-6 shadow-sm"
                >
                  <h3 className="font-bold text-[#0F172A] text-base sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-[#64748B] leading-relaxed text-center">
              Contact details on this page are taken from the official HBL
              website (hbl.com). This page is a contact-information guide
              published by LocalePak and is not affiliated with HBL. For
              official services, visit{' '}
              <a
                href="https://www.hbl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                hbl.com
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
