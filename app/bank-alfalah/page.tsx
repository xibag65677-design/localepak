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
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// Static contact-information page for Bank Alfalah (Pakistan). No database
// read/write, no Firestore — all contact details below are verified from
// the official Bank Alfalah website (bankalfalah.com) only. This is the
// second page in a one-bank-per-day sequence (after /meezan-bank/); its
// slug (/bank-alfalah/) follows the same top-level pattern. Do NOT add
// this page to sitemap.ts (owner order 2026-12-04) — the owner indexes
// each live link himself in Google Search Console.

const TITLE = 'Bank Alfalah Helpline 111-225-111 | Contact Number & Email'
const DESCRIPTION =
  'Bank Alfalah helpline 111-225-111 (24/7). Email contactus@bankalfalah.com. Head office, I.I. Chundrigar Road, Karachi. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/bank-alfalah'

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

const BANK_ALFALAH_FAQS = [
  {
    question: 'What is the Bank Alfalah helpline number?',
    answer:
      'The Bank Alfalah helpline (UAN) is 111-225-111, available 24/7. From a landline within Pakistan, dial 111-225-111. From a mobile, dial 021 111-225-111 or 042 111-225-111. From outside Pakistan, dial +92 21 111-225-111 or +92 42 111-225-111.',
  },
  {
    question: 'What is the Bank Alfalah Alfa helpline number?',
    answer:
      'The Alfa (digital banking) helpline is 111-225-224 — dial 042 111-225-224. It is for help with the Alfa app and digital banking services.',
  },
  {
    question: 'What is the Bank Alfalah email address?',
    answer:
      'You can email Bank Alfalah at contactus@bankalfalah.com for general enquiries.',
  },
  {
    question: 'Where is the Bank Alfalah head office?',
    answer:
      'Bank Alfalah’s head office is B.A. Building, I.I. Chundrigar Road, Karachi-74000, Pakistan.',
  },
  {
    question: 'How can I find a Bank Alfalah branch near me?',
    answer:
      'Bank Alfalah has 1,200+ branches in 250+ cities across Pakistan. Use the branch and ATM locator on the official Bank Alfalah website (bankalfalah.com) to find the nearest branch or ATM to you.',
  },
  {
    question: 'How do I contact Bank Alfalah about a complaint?',
    answer:
      'For complaints, call the 24/7 helpline on 111-225-111, or write to the Complaint Management Unit, 6th Floor, State Life (SLICO) Building, I.I. Chundrigar Road, Karachi. Fraud complaints are also reported through the 24/7 helpline.',
  },
]

const HELPLINES = [
  {
    label: 'Main helpline (24/7)',
    number: '111-225-111',
    href: 'tel:+9221111225111',
    note: '021 / 042 111-225-111',
  },
  {
    label: 'Alfa (digital banking)',
    number: '111-225-224',
    href: 'tel:+9242111225224',
    note: '042 111-225-224',
  },
  {
    label: 'Premier banking',
    number: '111-225-226',
    href: 'tel:+9221111225226',
    note: '021 111-225-226',
  },
  {
    label: 'American Express',
    number: '111-226-111',
    href: 'tel:+9221111226111',
    note: '021 / 042 111-226-111',
  },
  {
    label: 'Branchless banking',
    number: '111-225-229',
    href: 'tel:+9221111225229',
    note: '021 111-225-229',
  },
  {
    label: 'BISP',
    number: '111-427-111',
    href: 'tel:+9221111427111',
    note: '021 111-427-111',
  },
  {
    label: 'Platinum (toll-free)',
    number: '0800-22225',
    href: 'tel:080022225',
    note: 'Toll-free within Pakistan',
  },
]

export default function BankAlfalahPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/bank-alfalah/#webpage',
        url: 'https://www.localepak.com/bank-alfalah',
        name: 'Bank Alfalah Helpline 111-225-111 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.bankalfalah.com/#bank' },
        mainEntity: { '@id': 'https://www.bankalfalah.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.bankalfalah.com/#bank',
        name: 'Bank Alfalah',
        alternateName: 'Bank Alfalah Limited',
        description:
          'Bank Alfalah is a commercial bank in Pakistan with 1,200+ branches in 250+ cities. 24/7 helpline 111-225-111.',
        url: 'https://www.bankalfalah.com',
        telephone: '+92-21-111-225-111',
        email: 'contactus@bankalfalah.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'B.A. Building, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          postalCode: '74000',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-225-111',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-42-111-225-224',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/bank-alfalah/#faq',
        mainEntity: BANK_ALFALAH_FAQS.map((faq) => ({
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
        '@id': 'https://www.localepak.com/bank-alfalah/#breadcrumb',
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
            name: 'Bank Alfalah',
            item: 'https://www.localepak.com/bank-alfalah',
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
              24/7 Helpline — 1,200+ Branches in 250+ Cities
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              Bank Alfalah Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Bank Alfalah’s 24/7 helpline, Alfa, Premier and American Express
              numbers, head office address and email — all official contact
              details in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111225111"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-225-111
              </a>
              <a
                href="tel:+9242111225224"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Headphones className="w-5 h-5" />
                Alfa Helpline 111-225-224
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-225-111 from a landline, or 021 / 042
              111-225-111 from a mobile. From abroad, dial +92 21 111-225-111.
            </p>
          </div>
        </section>

        {/* HELPLINE TABLE */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Bank Alfalah Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Every helpline below is from Bank Alfalah’s official website
                (bankalfalah.com). The main helpline is open 24/7.
              </p>
            </div>

            <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[#D1FAE5] shadow-sm">
              <table className="w-full text-left text-sm sm:text-base">
                <thead>
                  <tr className="bg-[#0F172A] text-white">
                    <th className="px-4 sm:px-6 py-4 font-bold">Service</th>
                    <th className="px-4 sm:px-6 py-4 font-bold">Number</th>
                    <th className="hidden sm:table-cell px-4 sm:px-6 py-4 font-bold">
                      Dial as
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {HELPLINES.map((line, index) => (
                    <tr
                      key={line.label}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-[#F4F7FC]'}
                    >
                      <td className="px-4 sm:px-6 py-4 font-semibold text-[#0F172A]">
                        {line.label}
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <a
                          href={line.href}
                          className="text-[#059669] font-bold hover:underline"
                        >
                          {line.number}
                        </a>
                      </td>
                      <td className="hidden sm:table-cell px-4 sm:px-6 py-4 text-[#475569]">
                        {line.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-[#64748B]">
              <Clock className="w-4 h-4 text-[#64748B]" />
              Main helpline 111-225-111 is available 24 hours a day, 7 days a
              week — including for fraud complaints.
            </p>

            {/* EMAIL + HEAD OFFICE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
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
                      For general enquiries
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>General email:</strong>{' '}
                  <a
                    href="mailto:contactus@bankalfalah.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    contactus@bankalfalah.com
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to Bank Alfalah by email for general questions about
                  accounts, products and services.
                </p>
              </div>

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
                      B.A. Building, Karachi
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  B.A. Building, I.I. Chundrigar Road, Karachi-74000, Pakistan
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Bank Alfalah also has a presence in Afghanistan, Bangladesh,
                  Bahrain and the UAE (representative office).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW TO CALL */}
        <section className="py-16 bg-[#ECFDF5] border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                How to Call Bank Alfalah
              </h2>
              <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                <li>
                  <strong className="text-[#0F172A]">From a landline in Pakistan:</strong>{' '}
                  dial 111-225-111.
                </li>
                <li>
                  <strong className="text-[#0F172A]">From a mobile in Pakistan:</strong>{' '}
                  dial 021 111-225-111 or 042 111-225-111.
                </li>
                <li>
                  <strong className="text-[#0F172A]">From outside Pakistan:</strong>{' '}
                  dial +92 21 111-225-111 or +92 42 111-225-111.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Alfa app help:</strong>{' '}
                  call the Alfa helpline on 111-225-224 (042 111-225-224).
                </li>
                <li>
                  <strong className="text-[#0F172A]">Complaints:</strong>{' '}
                  call the 24/7 helpline, or write to the Complaint
                  Management Unit, 6th Floor, State Life (SLICO) Building,
                  I.I. Chundrigar Road, Karachi.
                </li>
              </ul>
            </div>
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
                Find a Bank Alfalah Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Bank Alfalah operates <strong>1,200+ branches in 250+ cities</strong>{' '}
                across Pakistan. Use the branch and ATM locator on the official
                Bank Alfalah website to find the nearest branch or ATM to you.
              </p>
              <a
                href="https://www.bankalfalah.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on bankalfalah.com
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
                Quick answers about Bank Alfalah’s helpline, email and branches.
              </p>
            </div>
            <div className="space-y-4">
              {BANK_ALFALAH_FAQS.map((faq) => (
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
              Alfalah website (bankalfalah.com). This page is a
              contact-information guide published by LocalePak and is not
              affiliated with Bank Alfalah. For official services, visit{' '}
              <a
                href="https://www.bankalfalah.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                bankalfalah.com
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
