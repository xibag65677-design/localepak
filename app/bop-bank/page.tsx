// DRAFT — Bank of Punjab (BOP) static contact page for LocalePak (not yet placed).
// Place at: ~/workspace/localepak-newrepo/app/bop-bank/page.tsx
// (mirror of app/ubl-bank/page.tsx, same layout; facts verified from
// bop.com.pk only — see ~/workspace/bank-research/bop-bank-research-2026-12-09.md:
// helpline UAN 111-267-200, from abroad +92 21 111-267-200 or +92 42 111-267-200,
// complaints@bop.com.pk, RDA rda@bop.com.pk, head office BOP Tower 10-B Block
// E-II Main Boulevard Gulberg III Lahore 54660, 901 branches / 953 ATMs as at
// 31 Mar 2026 per the bank's quarterly report.)
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.
// DIFFERENT ANGLE from the PakListings version (standing rule: same keyword on
// both directories gets different content + a different angle): this page is
// the helpline-first quick answer, while the PakListings page leads with
// complaints & escalation.
// Do NOT print "24/7" for BOP (not verified on any official BOP page).
// Do NOT print the old Big City Plaza Complaint Management Unit address
// (superseded by the BOP Tower address). Do NOT print the old UAN 111-200-100.
// Do NOT print +92 42 35783700 as a helpline (head-office switchboard).
// Do NOT claim a 2-working-day complaint acknowledgement (BOP states none).

import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Building2,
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

// Static contact-information page for The Bank of Punjab (constituted 1989
// under The Bank of Punjab Act, scheduled bank since 19 Sep 1994, PACRA AAA
// long term / A1+ short term). No database read/write, no Firestore — all
// contact details below are verified from the official BOP website
// (bop.com.pk) only. Sixth page in the one-bank-per-day sequence (after
// Meezan Bank, live 2026-12-04, Bank Alfalah, live 2026-12-05, Bank Al Habib,
// live 2026-12-06/08, HBL, live 2026-12-07/08, and UBL, live on both sites
// 2026-12-08).

const TITLE = 'BOP Helpline 111-267-200 | Contact Number & Email'
const DESCRIPTION =
  'Bank of Punjab helpline 111-267-200 (UAN). Complaints email complaints@bop.com.pk. Head office BOP Tower, Gulberg III, Lahore. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/bop-bank'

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

const BOP_FAQS = [
  {
    question: 'What is the Bank of Punjab helpline number?',
    answer:
      'The Bank of Punjab helpline (Call Center, UAN) is 111-267-200. Within Pakistan dial 111-267-200; from Lahore dial 042 111-267-200. The helpline handles account queries, cards, complaints and customer care.',
  },
  {
    question: 'How do I call Bank of Punjab from abroad?',
    answer:
      'From outside Pakistan, call BOP on +92 21 111-267-200 or +92 42 111-267-200. The same numbers are published for Roshan Digital Account help.',
  },
  {
    question: 'What is the Bank of Punjab complaints email address?',
    answer:
      'You can email BOP complaints to complaints@bop.com.pk. For Roshan Digital Account queries, email rda@bop.com.pk.',
  },
  {
    question: 'Where is the Bank of Punjab head office?',
    answer:
      'The Bank of Punjab is headquartered at BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III, Lahore – 54660, Pakistan.',
  },
  {
    question: 'How do I block a lost or stolen BOP card?',
    answer:
      'Call the BOP Call Center immediately on 111-267-200 to report the loss and block the card, or contact your branch during business hours. Never share your card PIN or OTP with anyone — BOP staff will never ask for them.',
  },
  {
    question: 'How can I find a Bank of Punjab branch near me?',
    answer:
      'BOP operates 901 branches (including 210 Taqwa Islamic Banking branches) and 953 ATMs in Pakistan (bank quarterly report, 31 March 2026). Use the branch and ATM locator on the official BOP website (bop.com.pk) to find the nearest branch or ATM.',
  },
]

export default function BopBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/bop-bank/#webpage',
        url: 'https://www.localepak.com/bop-bank',
        name: 'BOP Helpline 111-267-200 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.bop.com.pk/#bank' },
        mainEntity: { '@id': 'https://www.bop.com.pk/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.bop.com.pk/#bank',
        name: 'The Bank of Punjab',
        alternateName: 'BOP',
        description:
          'The Bank of Punjab (BOP) is a public-sector scheduled bank headquartered in Lahore, established in 1989, with 901 branches and 953 ATMs in Pakistan.',
        url: 'https://www.bop.com.pk',
        telephone: '+92-42-111-267-200',
        email: 'complaints@bop.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III',
          addressLocality: 'Lahore',
          postalCode: '54660',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-42-111-267-200',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-267-200',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/bop-bank/#faq',
        mainEntity: BOP_FAQS.map((faq) => ({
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
        '@id': 'https://www.localepak.com/bop-bank/#breadcrumb',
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
            name: 'BOP Bank',
            item: 'https://www.localepak.com/bop-bank',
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
              Call Center (UAN)
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              BOP Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              The Bank of Punjab helpline, abroad numbers, head office
              address and complaints email — all official contact details in
              one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9242111267200"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-267-200
              </a>
              <a
                href="mailto:complaints@bop.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email complaints@bop.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-267-200. From abroad, dial +92 21
              111-267-200 or +92 42 111-267-200.
            </p>
          </div>
        </section>

        {/* CONTACT METHODS GRID */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Bank of Punjab Contact Details
              </h2>
              <p className="mt-2 text-[#475569]">
                Official helpline, abroad numbers, email and head office.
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
                      Helpline (UAN)
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Call Center — queries &amp; complaints
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] mb-4">
                  <li>
                    <strong>Helpline:</strong>{' '}
                    <a href="tel:+9242111267200" className="text-[#059669] font-bold hover:underline">
                      111-267-200
                    </a>{' '}
                    <span className="text-[#64748B]">(042 111-267-200)</span>
                  </li>
                  <li>
                    <strong>From abroad:</strong>{' '}
                    <a href="tel:+9221111267200" className="text-[#059669] font-bold hover:underline">
                      +92 21 111-267-200
                    </a>{' '}
                    <span className="text-[#64748B]">or +92 42 111-267-200</span>
                  </li>
                  <li>
                    <strong>Roshan Digital Account:</strong>{' '}
                    <a href="mailto:rda@bop.com.pk" className="text-[#059669] font-bold hover:underline">
                      rda@bop.com.pk
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Headphones className="w-4 h-4 text-[#64748B]" />
                    One UAN for account queries, cards and complaints
                  </li>
                </ul>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints are also handled by email to
                  complaints@bop.com.pk (see below).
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
                      For complaints &amp; suggestions
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>Complaints:</strong>{' '}
                  <a
                    href="mailto:complaints@bop.com.pk"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    complaints@bop.com.pk
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to BOP by email to lodge a complaint or suggestion.
                  For Roshan Digital Account queries, email rda@bop.com.pk.
                  If a complaint stays unresolved, it can be escalated to
                  the Banking Mohtasib Pakistan.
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
                      BOP Tower, Gulberg III, Lahore
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III,
                  Lahore – 54660, Pakistan
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints can also be lodged by post to the head office:
                  2nd Floor SQD, BOP Tower, 10-B, Block E-II, Main Boulevard,
                  Gulberg III, Lahore.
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
                  Call the BOP Call Center on{' '}
                  <a href="tel:+9242111267200" className="text-[#059669] font-bold hover:underline">
                    111-267-200
                  </a>{' '}
                  to report the loss and block the card.
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Never share your card number, PIN or OTP with anyone — BOP
                  staff will never ask for them. You can also contact your
                  branch during business hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BRANCH NETWORK / FIND A BRANCH */}
        <section className="py-16 bg-[#ECFDF5] border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#D1FAE5] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Find a Bank of Punjab Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                BOP operates <strong>901 branches and 953 ATMs</strong>{' '}
                in Pakistan (bank quarterly report, 31 March 2026), including
                210 Taqwa Islamic Banking branches. Use the branch and ATM
                locator on the official BOP website to find the nearest
                branch or ATM to you.
              </p>
              <a
                href="https://www.bop.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on bop.com.pk
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-[#475569]">
                Quick answers about BOP’s helpline, abroad numbers,
                email and branches.
              </p>
            </div>
            <div className="space-y-4">
              {BOP_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-6 shadow-sm"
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
              Contact details on this page are taken from the official Bank
              of Punjab website (bop.com.pk). This page is a
              contact-information guide published by LocalePak and is not
              affiliated with The Bank of Punjab. For official services,
              visit{' '}
              <a
                href="https://www.bop.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                bop.com.pk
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
