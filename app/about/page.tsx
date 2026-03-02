'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Navigation from '@/components/Navigation'
import PageHero from '@/components/PageHero'
import Footer from '@/components/Footer'
import Link from 'next/link'

const values = [
  {
    title: 'Integrity',
    description: 'We tell our clients the truth, even when it is difficult. Honest counsel is the foundation of every lasting relationship.'
  },
  {
    title: 'Tenacity',
    description: 'We pursue every angle, exhaust every option, and never yield until every legitimate avenue has been pursued on your behalf.'
  },
  {
    title: 'Excellence',
    description: 'We hold ourselves to the highest standards of legal craft. Our work product, our arguments, and our strategy reflect decades of refinement.'
  },
  {
    title: 'Discretion',
    description: 'Client confidentiality is sacred to us. Your matters are handled with absolute discretion and profound respect for your privacy.'
  }
]

const timeline = [
  { year: '1987', event: 'Founded by Margaret Hargrove and David Calloway in lower Manhattan with four attorneys.' },
  { year: '1994', event: 'Expanded to include a dedicated criminal defense practice. Won landmark reversal in U.S. Court of Appeals.' },
  { year: '2002', event: 'Opened second office in Washington, D.C. Named among Top 50 Law Firms in New York.' },
  { year: '2011', event: 'Corporate litigation team secured $800M verdict in a pharmaceutical liability case — the largest in firm history.' },
  { year: '2019', event: 'Expanded to 42 attorneys. Ranked #1 in client satisfaction in the Northeast by Law Firm Rankings Index.' },
  { year: '2024', event: 'Celebrating 37 years of distinguished service. Over $2 billion recovered for clients.' },
]

export default function AboutPage() {
  const valuesRef = useRef(null)
  const timelineRef = useRef(null)
  const valuesInView = useInView(valuesRef, { once: true, margin: '-100px' })
  const timelineInView = useInView(timelineRef, { once: true, margin: '-100px' })

  return (
    <main>
      <Navigation />
      <PageHero
        eyebrow="Hargrove & Calloway LLP"
        title="A Firm Built on"
        titleItalic="Principle"
        subtitle="Since 1987, we have guided clients through the most consequential legal challenges of their lives. Our story is written in the cases we have won and the people we have protected."
      />

      {/* Founding Story */}
      <section className="py-32 px-6 lg:px-12 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-moss overflow-hidden">
              <img src="/images/team.jpg" alt="Firm founders" className="w-full h-full object-cover opacity-60" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-moss font-sans">Our Founders</p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight">
              Margaret Hargrove <span className="text-charcoal/30">&</span><br />
              <span className="italic text-rust">David Calloway</span>
            </h2>
            <div className="space-y-4 text-charcoal/70 leading-relaxed">
              <p>Margaret Hargrove began her career as a public defender, honing her advocacy in courtrooms where the odds were rarely favorable. That experience forged a lawyer who never took a case unless prepared to fight it to the very end.</p>
              <p>David Calloway came from corporate law, advising Fortune 500 companies through mergers, disputes, and regulatory crises. Together, they built a firm that could stand in any arena and compete at the highest level.</p>
              <p>Though both have since retired from active practice, their philosophy permeates every matter this firm handles.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="py-32 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">What Guides Us</p>
            <h2 className="font-serif text-5xl lg:text-6xl">Our <span className="italic">Core Values</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + idx * 0.15 }}
                className="p-10 border border-cream/10 hover:border-gold/30 transition-colors duration-500 group"
              >
                <div className="h-px w-12 bg-gold mb-8" />
                <h3 className="font-serif text-3xl mb-4 group-hover:text-gold transition-colors duration-300">{value.title}</h3>
                <p className="text-cream/70 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineRef} className="py-32 px-6 lg:px-12 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-moss mb-4">Our Journey</p>
            <h2 className="font-serif text-5xl lg:text-6xl">37 Years of <span className="italic text-rust">History</span></h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-charcoal/10" />
            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -30 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + idx * 0.1 }}
                  className="flex gap-8 items-start pl-4"
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-8 h-8 rounded-full border-2 border-gold bg-cream flex items-center justify-center relative z-10">
                      <div className="w-2 h-2 rounded-full bg-gold" />
                    </div>
                  </div>
                  <div className="pb-4">
                    <p className="font-serif text-gold text-2xl mb-2">{item.year}</p>
                    <p className="text-charcoal/70 leading-relaxed">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 lg:px-12 bg-moss text-cream text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Ready to Speak with Us?</h2>
          <p className="text-cream/80 mb-10 leading-relaxed">Our attorneys are available for a confidential consultation. Let us assess your situation and explain your options.</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300">
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
