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
  MessageSquare,
  Phone,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// Static contact-information page for Meezan Bank (Pakistan's first and
// largest Islamic bank). No database read/write, no Firestore — all
// contact details below are verified from the official Meezan Bank
// website (meezanbank.com) only. This is the first page in a
// one-bank-per-day sequence; its slug (/meezan-bank/) and structure
// are the template for the next banks.

const TITLE = 'Meezan Bank Helpline 111-331-331 | Contact Number & Email'
const DESCRIPTION =
  'Meezan Bank helpline 111-331-331 (24/7) & 111-331-332. Email info@meezanbank.com. Head office Meezan House, Karachi. Find branches near you.'
const CANONICAL = 'https://www.localepak.com/meezan-bank'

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

const MEEZAN_FAQS = [
  {
    question: 'What is the Meezan Bank helpline number?',
    answer:
      'The Meezan Bank helpline (UAN) is 111-331-331, available 24/7. A second helpline number is 111-331-332. From outside Pakistan, dial +92 21 111-331-331 or +92 21 111-331-332. The same helpline handles complaints and customer care queries.',
  },
  {
    question: 'What is the Meezan Bank email address?',
    answer:
      'You can email Meezan Bank at info@meezanbank.com for general enquiries.',
  },
  {
    question: 'Where is the Meezan Bank head office?',
    answer:
      'Meezan Bank’s head office is Meezan House, C-25, Estate Avenue, SITE, Karachi, Sindh 75730, Pakistan. The head office PABX numbers are +92 21 38103500 and +92 21 37133500.',
  },
  {
    question: 'How can I find a Meezan Bank branch near me?',
    answer:
      'Meezan Bank has 1000+ branches in 320+ cities across Pakistan. Use the branch and ATM finder on the official Meezan Bank website (meezanbank.com) to find the nearest branch or ATM.',
  },
  {
    question: 'Does Meezan Bank have WhatsApp banking?',
    answer:
      'Yes. Meezan Bank’s WhatsApp Banking is available on 021-111-331-331.',
  },
]

export default function MeezanBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.localepak.com/meezan-bank/#webpage',
        url: 'https://www.localepak.com/meezan-bank',
        name: 'Meezan Bank Helpline 111-331-331 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.meezanbank.com/#bank' },
        mainEntity: { '@id': 'https://www.meezanbank.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.meezanbank.com/#bank',
        name: 'Meezan Bank',
        alternateName: 'Meezan Bank Limited',
        description:
          'Meezan Bank is Pakistan’s first and largest Islamic bank, with 1000+ branches in 320+ cities across Pakistan.',
        url: 'https://www.meezanbank.com',
        telephone: '+92-21-111-331-331',
        email: 'info@meezanbank.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Meezan House, C-25, Estate Avenue, SITE',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '75730',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-331-331',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-331-332',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.localepak.com/meezan-bank/#faq',
        mainEntity: MEEZAN_FAQS.map((faq) => ({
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
        '@id': 'https://www.localepak.com/meezan-bank/#breadcrumb',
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
            name: 'Meezan Bank',
            item: 'https://www.localepak.com/meezan-bank',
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
              Pakistan’s First &amp; Largest Islamic Bank
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              Meezan Bank Helpline, Contact Number &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Meezan Bank’s 24/7 helpline, head office address, email and
              WhatsApp Banking — all official contact details in one place.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111331331"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call Helpline 111-331-331
              </a>
              <a
                href="tel:+9221111331332"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Headphones className="w-5 h-5" />
                111-331-332 (24/7)
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-331-331 or 111-331-332. From abroad,
              dial +92 21 111-331-331.
            </p>
          </div>
        </section>

        {/* CONTACT METHODS GRID */}
        <section className="py-16 bg-white border-b border-[#D1FAE5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Meezan Bank Contact Details
              </h2>
              <p className="mt-2 text-[#475569]">
                Official helpline, email, head office and WhatsApp Banking.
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
                    <strong>Helpline 1:</strong>{' '}
                    <a href="tel:+9221111331331" className="text-[#059669] font-bold hover:underline">
                      111-331-331
                    </a>{' '}
                    <span className="text-[#64748B]">(+92 21 111-331-331)</span>
                  </li>
                  <li>
                    <strong>Helpline 2:</strong>{' '}
                    <a href="tel:+9221111331332" className="text-[#059669] font-bold hover:underline">
                      111-331-332
                    </a>{' '}
                    <span className="text-[#64748B]">(+92 21 111-331-332)</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#64748B]" />
                    Available 24 hours a day, 7 days a week
                  </li>
                </ul>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Complaints are also handled through the 24/7 helpline.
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
                      For general enquiries
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>General email:</strong>{' '}
                  <a
                    href="mailto:info@meezanbank.com"
                    className="text-[#059669] font-bold hover:underline"
                  >
                    info@meezanbank.com
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Write to Meezan Bank by email for general questions about
                  accounts, products and services.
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
                      Meezan House, Karachi
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  Meezan House, C-25, Estate Avenue, SITE, Karachi, Sindh
                  75730, Pakistan
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
                  <li>
                    <strong>PABX:</strong>{' '}
                    <a href="tel:+922138103500" className="text-[#059669] font-bold hover:underline">
                      +92 21 38103500
                    </a>
                    {', '}
                    <a href="tel:+922137133500" className="text-[#059669] font-bold hover:underline">
                      +92 21 37133500
                    </a>
                  </li>
                </ul>
              </div>

              {/* WhatsApp Banking */}
              <div className="bg-[#F4F7FC] border border-[#D1FAE5] rounded-2xl p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#16A34A] flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0F172A] text-lg">
                      WhatsApp Banking
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Chat with Meezan Bank on WhatsApp
                    </p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] mb-4">
                  <strong>WhatsApp Banking:</strong>{' '}
                  <a href="tel:+9221111331331" className="text-[#059669] font-bold hover:underline">
                    021-111-331-331
                  </a>
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Reach Meezan Bank’s WhatsApp Banking service on the same
                  helpline number.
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
                Find a Meezan Bank Branch Near You
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Meezan Bank operates <strong>1000+ branches in 320+ cities</strong>{' '}
                across Pakistan. Use the branch and ATM finder on the official
                Meezan Bank website to find the nearest branch or ATM to you.
              </p>
              <a
                href="https://www.meezanbank.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on meezanbank.com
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
                Quick answers about Meezan Bank’s helpline, email and branches.
              </p>
            </div>
            <div className="space-y-4">
              {MEEZAN_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official Meezan
              Bank website (meezanbank.com). This page is a contact-information
              guide published by LocalePak and is not affiliated with Meezan
              Bank. For official services, visit{' '}
              <a
                href="https://www.meezanbank.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#059669] font-bold hover:underline"
              >
                meezanbank.com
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
