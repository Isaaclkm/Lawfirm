'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-moss/20 to-charcoal">
        <img
          src="/images/hero.webp"
          alt="Law firm interior"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/80" />
      </div>

      {/* Decorative line */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
        <div className="w-px h-24 bg-gold/40" />
        <p className="text-gold/60 text-[10px] tracking-[0.4em] uppercase [writing-mode:vertical-rl]">Est. 1987</p>
        <div className="w-px h-24 bg-gold/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold text-xs tracking-[0.4em] uppercase mb-8 font-sans"
        >
          Distinguished Legal Counsel Since 1987
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-cream mb-6 leading-[0.9]">
            Justice
            <br />
            <span className="italic text-gold">Demands</span>
            <br />
            Excellence
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-cream/70 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Hargrove & Calloway LLP has defended the rights of individuals and corporations across complex litigation, corporate law, and high-stakes disputes for over three decades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/contact"
            className="px-10 py-4 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Schedule Consultation
          </Link>
          <Link
            href="/practice-areas"
            className="px-10 py-4 border-2 border-cream/60 text-cream font-sans text-sm tracking-widest uppercase hover:bg-cream hover:text-charcoal transition-all duration-300"
          >
            Our Practice Areas
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 bg-cream/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
