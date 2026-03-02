'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  titleItalic?: string
  subtitle?: string
  dark?: boolean
}

export default function PageHero({ eyebrow, title, titleItalic, subtitle, dark = true }: PageHeroProps) {
  return (
    <section className={`relative pt-40 pb-24 px-6 lg:px-12 overflow-hidden ${dark ? 'bg-charcoal text-cream' : 'bg-cream text-charcoal'}`}>
      {/* Decorative elements */}
      <div className={`absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl -z-0 ${dark ? 'bg-moss/10' : 'bg-rust/5'}`} />
      <div className={`absolute bottom-0 left-0 w-64 h-64 rounded-full blur-3xl -z-0 ${dark ? 'bg-gold/5' : 'bg-moss/5'}`} />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-gold mb-6 font-sans"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-6xl lg:text-8xl leading-tight mb-8 max-w-4xl"
        >
          {title}
          {titleItalic && (
            <>
              <br />
              <span className="italic text-rust">{titleItalic}</span>
            </>
          )}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`text-lg leading-relaxed max-w-2xl ${dark ? 'text-cream/70' : 'text-charcoal/70'}`}
          >
            {subtitle}
          </motion.p>
        )}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="h-px w-32 bg-gold mt-10 origin-left"
        />
      </div>
    </section>
  )
}
