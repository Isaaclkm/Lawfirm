'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Navigation from '@/components/Navigation'
import PageHero from '@/components/PageHero'
import Footer from '@/components/Footer'
import Link from 'next/link'

const practices = [
  {
    title: 'Corporate Litigation',
    highlight: 'Commercial',
    description: 'We represent corporations and individuals in complex commercial disputes across state and federal courts. From contract breaches to shareholder derivative actions, our litigators bring a strategic, results-driven approach to every matter.',
    services: ['Contract disputes & enforcement', 'Shareholder & partnership conflicts', 'Business tort claims', 'Injunctive relief proceedings', 'Appellate practice'],
  },
  {
    title: 'Criminal Defense',
    highlight: 'Defense',
    description: 'Facing criminal charges is one of the most frightening experiences a person can endure. Our criminal defense team provides fearless representation for white-collar crime, federal investigations, and high-profile criminal matters.',
    services: ['Federal criminal defense', 'White-collar crime', 'Securities fraud', 'Government investigations', 'Post-conviction appeals'],
  },
  {
    title: 'Real Estate Law',
    highlight: 'Property',
    description: 'Our real estate practice handles the full spectrum of property matters, from major commercial acquisitions and development disputes to complex zoning and land use litigation.',
    services: ['Commercial acquisitions & sales', 'Development disputes', 'Zoning & land use', 'Lease negotiations', 'Construction litigation'],
  },
  {
    title: 'Employment Law',
    highlight: 'Workplace',
    description: 'We counsel both employers and executives through the complexities of employment relationships, including discrimination claims, executive compensation disputes, and non-compete enforcement.',
    services: ['Discrimination & harassment claims', 'Executive severance negotiations', 'Non-compete enforcement', 'Wage & hour disputes', 'Wrongful termination'],
  },
  {
    title: 'Mergers & Acquisitions',
    highlight: 'Transactional',
    description: 'Our M&A team guides clients through transformative transactions — from initial due diligence through closing — with the rigor and foresight that complex deals demand.',
    services: ['Buy-side & sell-side representation', 'Due diligence management', 'Deal structuring', 'Regulatory approvals', 'Post-closing disputes'],
  },
  {
    title: 'Intellectual Property',
    highlight: 'IP',
    description: 'In a knowledge economy, protecting your ideas is protecting your business. We litigate patent, trademark, and trade secret matters with the same tenacity we bring to every other dispute.',
    services: ['Patent infringement litigation', 'Trademark disputes', 'Trade secret protection', 'Copyright enforcement', 'IP licensing & strategy'],
  },
]

export default function PracticeAreasPage() {
  return (
    <main>
      <Navigation />
      <PageHero
        eyebrow="Our Expertise"
        title="Practice"
        titleItalic="Areas"
        subtitle="Decades of focused expertise across the disciplines that matter most to our clients. Whatever challenge you face, we have the experience to meet it."
      />

      <section className="py-24 px-6 lg:px-12 bg-cream">
        <div className="max-w-7xl mx-auto space-y-4">
          {practices.map((practice, idx) => (
            <PracticeCard key={practice.title} practice={practice} idx={idx} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 bg-moss text-cream text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Get Started</p>
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Don't Face This Alone</h2>
          <p className="text-cream/80 mb-10 leading-relaxed">Our attorneys have handled thousands of matters across every practice area. A confidential consultation costs nothing and could change everything.</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300">
            Speak to an Attorney
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function PracticeCard({ practice, idx }: { practice: typeof practices[0]; idx: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: idx * 0.05 }}
      className="group bg-white border border-charcoal/5 hover:border-moss/20 hover:shadow-xl transition-all duration-500 overflow-hidden"
    >
      <div className="p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <span className="inline-block px-4 py-1 bg-gold/10 text-gold text-xs tracking-widest uppercase font-sans mb-6">
            {practice.highlight}
          </span>
          <h3 className="font-serif text-3xl lg:text-4xl text-charcoal group-hover:text-moss transition-colors duration-300 leading-tight">
            {practice.title}
          </h3>
          <div className="h-px w-12 bg-gold mt-6 group-hover:w-24 transition-all duration-500" />
        </div>

        <div className="lg:col-span-2 space-y-6">
          <p className="text-charcoal/70 leading-relaxed text-lg">{practice.description}</p>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-moss mb-4 font-sans">Services Include</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {practice.services.map((s) => (
                <li key={s} className="flex items-start gap-3 text-sm text-charcoal/70">
                  <span className="text-gold mt-0.5 flex-shrink-0">—</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/contact" className="inline-flex items-center text-sm tracking-wider uppercase text-moss group-hover:text-rust transition-colors duration-300">
            Discuss Your Case
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
