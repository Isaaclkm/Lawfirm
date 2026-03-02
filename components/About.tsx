'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-32 px-6 lg:px-12 bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] lg:h-[700px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-moss to-charcoal overflow-hidden">
              <img
                src="/images/lawstock.avif"
                alt="Hargrove & Calloway firm interior"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold/10 -z-10" />
            <div className="absolute top-8 -left-8 w-40 h-40 border border-gold/20 -z-10" />
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <p className="text-sm tracking-[0.3em] uppercase text-moss font-sans">
                Our Legacy
              </p>
              <h2 className="font-serif text-5xl lg:text-6xl leading-tight">
                Over Three Decades
                <br />
                of <span className="italic text-rust">Unwavering</span> Advocacy
              </h2>
            </div>

            <div className="space-y-6 text-charcoal/70 leading-relaxed">
              <p className="text-lg">
                Founded in 1987 by Margaret Hargrove and David Calloway, our firm was built on a singular principle: that every client deserves relentless advocacy and honest counsel. That principle still guides every case we take.
              </p>
              <p className="text-lg">
                From landmark corporate litigation to high-stakes criminal defense, we have shaped legal outcomes across the region. Our attorneys are recognized in the courtroom and respected at the negotiating table.
              </p>
              <p className="text-lg">
                We do not measure success by the number of cases we handle, but by the lives and businesses we protect. When the stakes are highest, Hargrove & Calloway stands with you.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-12 pt-8 border-t border-charcoal/10"
            >
              <div>
                <p className="font-serif text-4xl text-charcoal">37+</p>
                <p className="text-sm uppercase tracking-wider text-charcoal/60 mt-1">Years</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-charcoal">$2B+</p>
                <p className="text-sm uppercase tracking-wider text-charcoal/60 mt-1">Recovered</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-charcoal">98%</p>
                <p className="text-sm uppercase tracking-wider text-charcoal/60 mt-1">Success Rate</p>
              </div>
            </motion.div>

            <Link
              href="/about"
              className="inline-flex items-center text-sm tracking-wider uppercase text-moss hover:text-rust transition-colors duration-300 group"
            >
              Learn Our Story
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
