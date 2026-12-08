// DRAFT — Bank Al Habib static contact page for LocalePak (not yet placed).
// Place at: ~/workspace/localepak-newrepo/app/bank-al-habib/page.tsx
// (mirror of app/bank-alfalah/page.tsx, same layout; facts verified from
// bankalhabib.com only — see ~/workspace/bank-research/bank-al-habib-research-2026-12-05.md,
// re-verified against bankalhabib.com search results 2026-12-05 evening:
// helpline 111-014-014 / 0800-00006, info@bankalhabib.com,
// complaint@bankalhabib.com, +92-21-32446978 / 32464283 / 32464285.)
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.
// SWIFT code BAHLPKKA deliberately OMITTED — not confirmed on bankalhabib.com.
// City count given as "550+ cities" — the bank's announcement says 556 in the
// title and 554 in the body, so no exact figure is printed. feedback@ is NOT
// presented as the complaints email (official Contact Us page: complaint@).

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

// Static contact-information page for Bank AL Habib (one of Pakistan's
// oldest private banks; incorporated October 1991, operations began
// January 1992; a Dawood Habib Group company). No database read/write,
// no Firestore — all contact details below are verified from the official
// Bank AL Habib website (bankalhabib.com) only. Third page in the
// one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, and
// Bank Alfalah, live 2026-12-05).

const TITLE = 'Bank Al Habib Helpline 111-014-014 | Contact Number & Email'
const DESCRIPTION =
  'Bank Al Habib helpline 111-014-014 (24/7), toll-free 0800-00006. Email info@bankalhabib.com. Head office I.I. Chundrigar Road, Karachi. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/bank-al-habib'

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

const BANK_AL_HABIB_FAQS = [
  {
    question: 'What is the Bank Al Habib helpline number?',
    answer:
      'The Bank Al Habib helpline (UAN) is 111-014-014, available 24/7. Within Pakistan dial 111-014-014; from Karachi dial 021 111-014-014. From outside Pakistan, dial +92 21 111-014-014. The helpline handles account queries, cards, complaints and customer care.',
  },
  {
    question: 'What is the Bank Al Habib toll-free number?',
    answer:
      'The Bank Al Habib toll-free helpline is 0800-00006. It is the number to call for card-related help, including reporting a lost or stolen card, alongside the main helpline 111-014-014.',
  },
  {
    question: 'What is the Bank Al Habib email address?',
    answer:
      'You can email Bank Al Habib at info@bankalhabib.com for general enquiries and requests. For complaints, email complaint@bankalhabib.com.',
  },
  {
    question: 'Where is the Bank Al Habib head office?',
    answer:
      'Bank Al Habib’s head office (Principal Office) is 4th Floor, MacKinnon’s Building, I.I. Chundrigar Road, Karachi, Pakistan. The head office telephone is (021) 32412421 and the UAN is 111-786-110.',
  },
  {
    question: 'How do I block a lost or stolen Bank Al Habib card?',
    answer:
      'Call the BAHL 24/7 Call Center immediately on 111-014-014 or the toll-free number 0800-00006 to report the loss and block the card, or contact your relationship branch during business hours.',
  },
  {
    question: 'How can I find a Bank Al Habib branch near me?',
    answer:
      'Bank Al Habib operates 1,356 branches and sub-branches across 550+ cities in Pakistan. Use the branch and ATM locator on the official Bank AL Habib website (bankalhabib.com) to find the nearest branch or ATM.',
  },
]

export default function BankAlHabibPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/bank-al-habib/#webpage',
        url: 'https://www.localepak.com/bank-al-habib',
        name: 'Bank Al Habib Helpline 111-014-014 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.bankalhabib.com/#bank' },
        mainEntity: { '@id': 'https://www.bankalhabib.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.bankalhabib.com/#bank',
        name: 'Bank AL Habib',
        alternateName: 'Bank Al Habib Limited',
        description:
          'Bank AL Habib is one of Pakistan’s oldest private banks, incorporated in October 1991, with 1,356 branches and sub-branches across 550+ cities in Pakistan.',
        url: 'https://www.bankalhabib.com',
        telephone: '+92-21-111-014-014',
        email: 'info@bankalhabib.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: "4th Floor, MacKinnon's Building, I.I. Chundrigar Road",
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-014-014',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-800-00006',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-32446978',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/bank-al-habib/#faq',
        mainEntity: BANK_AL_HABIB_FAQS.map((faq) => ({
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
        '@id': 'https://www.localepak.com/bank-al-habib/#breadcrumb',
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
            name: 'Bank Al Habib',
            item: 'https://www.localepak.com/bank-al-habib',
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
              Serving Pakistan Since 1992
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              Bank Al Habib Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Bank Al Habib’s 24/7 helpline, toll-free number, head office
              address and email — all official contact details in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111014014"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-014-014
              </a>
              <a
                href="tel:080000006"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Toll-Free 0800-00006
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-014-014. From abroad, dial +92 21
              111-014-014.
            </p>
          </div>
        </section>

        {/* CONTACT METHODS GRID */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Bank Al Habib Contact Details
              </h2>
              <p className="mt-2 text-[#475569]">
                Official helpline, toll-free number, email and head office.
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
                      Call centre — customer care &amp; complaints
                    </p>
                  </div>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569] mb-4">
                  <li>
                    <strong>Helpline:</strong>{' '}
                    <a href="tel:+9221111014014" className="text-[#059669] font-bold hover:underline">
                      111-014-014
                    </a>{' '}
                    <span className="text-[#64748B]">(021 111-014-014)</span>
                  </li>
                  <li>
                    <strong>Toll-free:</strong>{' '}
                    <a href="tel:080000006" className="text-[#059669] font-bold hover:underline">
                      0800-00006
                    </a>
                  </li>
                  <li>
                    <strong>From abroad:</strong>{' '}
                    <a href="tel:+9221111014014" className="text-[#059669] font-bold hover:underline">
                      +92 21 111-014-014
                    </a>
                  </li>
                  <li>
                    <strong>International helpline:</strong>{' '}
                    <a href="tel:+922132446978" className="text-[#059669] font-bold hover:underline">
                      +92 21 32446978
                    </a>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#64748B]" />
                    Main helpline available 24 hours a day, 7 days a week
                  </li>
                </ul>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints are also handled through the 24/7 helpline, or
                  by email to complaint@bankalhabib.com (see below).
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
                    href="mailto:info@bankalhabib.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    info@bankalhabib.com
                  </a>
                  <br />
                  <strong>Complaints email:</strong>{' '}
                  <a
                    href="mailto:complaint@bankalhabib.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    complaint@bankalhabib.com
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to Bank Al Habib by email for general questions about
                  accounts, cards and services, or to register a complaint.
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
                      MacKinnon’s Building, Karachi
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  4th Floor, MacKinnon’s Building, I.I. Chundrigar Road,
                  Karachi, Pakistan
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Head office telephone (021) 32412421; UAN 111-786-110.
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
                  Call the BAHL 24/7 Call Center on{' '}
                  <a href="tel:+9221111014014" className="text-[#059669] font-bold hover:underline">
                    111-014-014
                  </a>{' '}
                  or toll-free{' '}
                  <a href="tel:080000006" className="text-[#059669] font-bold hover:underline">
                    0800-00006
                  </a>{' '}
                  to report the loss and block the card.
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  You can also contact your relationship branch during
                  business hours.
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
                Find a Bank Al Habib Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Bank Al Habib operates <strong>1,356 branches and
                sub-branches across 550+ cities</strong> in Pakistan. Use the
                branch and ATM locator on the official Bank AL Habib website
                to find the nearest branch or ATM to you.
              </p>
              <a
                href="https://www.bankalhabib.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on bankalhabib.com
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
                Quick answers about Bank Al Habib’s helpline, toll-free
                number, email and branches.
              </p>
            </div>
            <div className="space-y-4">
              {BANK_AL_HABIB_FAQS.map((faq) => (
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
              AL Habib website (bankalhabib.com). This page is a
              contact-information guide published by LocalePak and is not
              affiliated with Bank AL Habib. For official services, visit{' '}
              <a
                href="https://www.bankalhabib.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                bankalhabib.com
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
