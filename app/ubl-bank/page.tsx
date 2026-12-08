// DRAFT — UBL (United Bank Limited) static contact page for LocalePak (not yet placed).
// Place at: ~/workspace/localepak-newrepo/app/ubl-bank/page.tsx
// (mirror of app/bank-al-habib/page.tsx, same layout; facts verified from
// ubldigital.com only — see ~/workspace/bank-research/ubl-bank-research-2026-12-07.md:
// helpline 111-825-888 (24/7 Contact Center), international/AJK +92-21-32446949,
// Signature Priority 0800-99825, Remittance/OMNI 111-825-777, UBL Funds 0800-00026,
// customer.services@ubl.com.pk, head office UBL Tower I.I. Chundrigar Road Karachi 74000,
// 2,081 branches / 3,878 ATMs per SBP 30 Jun 2026.)
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.
// DIFFERENT ANGLE from the PakListings version (standing rule: same keyword on
// both directories gets different content + a different angle): this page is
// the helpline-first quick answer, while the PakListings page leads with
// complaints & escalation.
// Do NOT print +92-21-111-825-888 as the international number (official page:
// +92-21-32446949). Do NOT print the Islamabad Jinnah Avenue address as head
// office (that is the registered office). Do NOT print 1,933 branches (older
// bank figure) — use the SBP Jun 2026 figure 2,081. No separate complaints@
// address exists for UBL — customer.services@ubl.com.pk covers both.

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

// Static contact-information page for United Bank Limited (established 1959,
// one of Pakistan's largest private-sector banks, ~11 million customers).
// No database read/write, no Firestore — all contact details below are
// verified from the official UBL website (ubldigital.com) only. Fifth page
// in the one-bank-per-day sequence (after Meezan Bank, live 2026-12-04,
// Bank Alfalah, live 2026-12-05, Bank Al Habib, live on PakListings
// 2026-12-06, and HBL, live on PakListings 2026-12-07).

const TITLE = 'UBL Helpline 111-825-888 | Contact Number & Email'
const DESCRIPTION =
  'UBL helpline 111-825-888 (24/7 contact center). Email customer.services@ubl.com.pk. Head office UBL Tower, Karachi. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/ubl-bank'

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

const UBL_FAQS = [
  {
    question: 'What is the UBL helpline number?',
    answer:
      'The UBL helpline (Contact Center, UAN) is 111-825-888, available 24 hours a day, 7 days a week. Within Pakistan dial 111-825-888; from Karachi dial 021 111-825-888. The helpline handles account queries, cards, complaints and customer care.',
  },
  {
    question: 'How do I call UBL from abroad?',
    answer:
      'From outside Pakistan, call UBL on +92 21 32446949. The same number (021-32446949) is listed for callers in Azad Jammu and Kashmir.',
  },
  {
    question: 'What is the UBL email address?',
    answer:
      'You can email UBL at customer.services@ubl.com.pk for general enquiries, feedback and complaints — UBL publishes this one email address for all three.',
  },
  {
    question: 'Where is the UBL head office?',
    answer:
      'UBL’s head office is UBL Tower, I.I. Chundrigar Road, Karachi – 74000, Pakistan. Its registered office is separate: 13th Floor, UBL Building, Jinnah Avenue, Blue Area, Islamabad.',
  },
  {
    question: 'How do I block a lost or stolen UBL card?',
    answer:
      'Call the UBL 24-hour Contact Center immediately on 111-825-888 to report the loss and block the card, or contact your branch during business hours.',
  },
  {
    question: 'How can I find a UBL branch near me?',
    answer:
      'UBL operates 2,081 branches and 3,878 ATMs in Pakistan (State Bank of Pakistan, 30 June 2026). Use the branch and ATM locator on the official UBL website (ubldigital.com) to find the nearest branch or ATM.',
  },
]

export default function UblBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/ubl-bank/#webpage',
        url: 'https://www.localepak.com/ubl-bank',
        name: 'UBL Helpline 111-825-888 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.ubldigital.com/#bank' },
        mainEntity: { '@id': 'https://www.ubldigital.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.ubldigital.com/#bank',
        name: 'United Bank Limited',
        alternateName: 'UBL',
        description:
          'United Bank Limited (UBL) is one of Pakistan’s largest private-sector banks, established in 1959, with 2,081 branches and 3,878 ATMs in Pakistan.',
        url: 'https://www.ubldigital.com',
        telephone: '+92-21-111-825-888',
        email: 'customer.services@ubl.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'UBL Tower, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-825-888',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-32446949',
            contactType: 'customer service',
            areaServed: ['PK', 'AJK'],
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/ubl-bank/#faq',
        mainEntity: UBL_FAQS.map((faq) => ({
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
        '@id': 'https://www.localepak.com/ubl-bank/#breadcrumb',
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
            name: 'UBL Bank',
            item: 'https://www.localepak.com/ubl-bank',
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
              24/7 Contact Center
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              UBL Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              UBL’s 24/7 helpline, international number, head office
              address and email — all official contact details in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111825888"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-825-888
              </a>
              <a
                href="mailto:customer.services@ubl.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email customer.services@ubl.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-825-888. From abroad, dial +92 21
              32446949.
            </p>
          </div>
        </section>

        {/* CONTACT METHODS GRID */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                UBL Contact Details
              </h2>
              <p className="mt-2 text-[#475569]">
                Official helpline, international number, email and head office.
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
                      24/7 Helpline (UAN)
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Contact Center — customer care &amp; complaints
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] mb-4">
                  <li>
                    <strong>Helpline:</strong>{' '}
                    <a href="tel:+9221111825888" className="text-[#059669] font-bold hover:underline">
                      111-825-888
                    </a>{' '}
                    <span className="text-[#64748B]">(021 111-825-888)</span>
                  </li>
                  <li>
                    <strong>From abroad / Azad Kashmir:</strong>{' '}
                    <a href="tel:+922132446949" className="text-[#059669] font-bold hover:underline">
                      +92 21 32446949
                    </a>
                  </li>
                  <li>
                    <strong>Signature Priority Banking:</strong>{' '}
                    <a href="tel:080099825" className="text-[#059669] font-bold hover:underline">
                      0800-99825
                    </a>
                  </li>
                  <li>
                    <strong>Remittance &amp; OMNI:</strong>{' '}
                    <a href="tel:+9221111825777" className="text-[#059669] font-bold hover:underline">
                      111-825-777
                    </a>
                  </li>
                  <li>
                    <strong>UBL Funds:</strong>{' '}
                    <a href="tel:080000026" className="text-[#059669] font-bold hover:underline">
                      0800-00026
                    </a>{' '}
                    <span className="text-[#64748B]">(Mon–Fri, 9am–9pm)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#64748B]" />
                    Main helpline available 24 hours a day, 7 days a week
                  </li>
                </ul>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints are also handled through the 24/7 helpline, or
                  by email to customer.services@ubl.com.pk (see below).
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
                      For general enquiries, feedback &amp; complaints
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>Email:</strong>{' '}
                  <a
                    href="mailto:customer.services@ubl.com.pk"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    customer.services@ubl.com.pk
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to UBL by email for general questions about accounts,
                  cards and services, or to register feedback or a complaint.
                  UBL acknowledges complaints with a reference number within
                  2 working days.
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
                      UBL Tower, Karachi
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  UBL Tower, I.I. Chundrigar Road, Karachi – 74000, Pakistan
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Registered office (separate): 13th Floor, UBL Building,
                  Jinnah Avenue, Blue Area, Islamabad.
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
                  Call the UBL 24-hour Contact Center on{' '}
                  <a href="tel:+9221111825888" className="text-[#059669] font-bold hover:underline">
                    111-825-888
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

        {/* BRANCH NETWORK / FIND A BRANCH */}
        <section className="py-16 bg-[#ECFDF5] border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#D1FAE5] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Find a UBL Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                UBL operates <strong>2,081 branches and 3,878 ATMs</strong>{' '}
                in Pakistan (State Bank of Pakistan, 30 June 2026). Use the
                branch and ATM locator on the official UBL website to find
                the nearest branch or ATM to you.
              </p>
              <a
                href="https://www.ubldigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on ubldigital.com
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
                Quick answers about UBL’s helpline, international number,
                email and branches.
              </p>
            </div>
            <div className="space-y-4">
              {UBL_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official UBL
              website (ubldigital.com). This page is a contact-information
              guide published by LocalePak and is not affiliated with UBL.
              For official services, visit{' '}
              <a
                href="https://www.ubldigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                ubldigital.com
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
