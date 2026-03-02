'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const areas = [
  {
    title: 'Corporate Litigation',
    description: 'Aggressive representation in complex commercial disputes, contract breaches, and shareholder conflicts.',
    highlight: 'Commercial',
    icon: '⚖',
  },
  {
    title: 'Criminal Defense',
    description: 'Experienced, strategic defense for white-collar crime, federal charges, and high-profile criminal matters.',
    highlight: 'Defense',
    icon: '🛡',
  },
  {
    title: 'Real Estate Law',
    description: 'Counsel for acquisitions, development disputes, zoning matters, and commercial lease negotiations.',
    highlight: 'Property',
    icon: '🏛',
  }
]

export default function PracticeAreasPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-32 px-6 lg:px-12 bg-cream relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-rust/5 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-moss/5 rounded-full blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-moss mb-4">
            What We Do
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl">
            Practice <span className="italic text-rust">Areas</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {areas.map((area, idx) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + idx * 0.15 }}
              className="group relative bg-white hover:shadow-2xl transition-all duration-500 border border-charcoal/5 hover:border-moss/20 overflow-hidden p-10"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-rust transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="mb-6">
                <span className="inline-block px-4 py-1 bg-gold/10 text-gold text-xs tracking-widest uppercase font-sans">
                  {area.highlight}
                </span>
              </div>

              <h3 className="font-serif text-3xl mb-4 text-charcoal group-hover:text-moss transition-colors duration-300">
                {area.title}
              </h3>

              <p className="text-charcoal/70 leading-relaxed mb-8">
                {area.description}
              </p>

              <Link
                href="/practice-areas"
                className="inline-flex items-center text-sm tracking-wider uppercase text-moss group-hover:text-rust transition-colors duration-300"
              >
                Learn More
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Link
            href="/practice-areas"
            className="inline-block px-8 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-cream transition-all duration-300 text-sm tracking-widest uppercase"
          >
            View All Practice Areas
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
