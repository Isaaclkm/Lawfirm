'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const testimonials = [
  {
    quote: "When our company faced a $40 million lawsuit, Hargrove & Calloway's team dismantled the opposing case with a precision I've never witnessed in a courtroom. The result saved our business.",
    name: "Richard Okafor",
    title: "CEO, Meridian Capital Group",
  },
  {
    quote: "In the darkest moment of my life, facing federal charges I did not commit, this firm fought for the truth. The charges were dismissed. I owe them everything.",
    name: "James Whitfield",
    title: "Former Client",
  },
  {
    quote: "Their real estate team navigated a development dispute that three other firms had told us was unwinnable. They won. Their knowledge of property law is without parallel.",
    name: "Sandra Park",
    title: "Managing Director, Evergreen Properties",
  }
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-32 px-6 lg:px-12 bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
            Client Voices
          </p>
          <h2 className="font-serif text-5xl lg:text-6xl">
            What Our Clients <span className="italic">Say</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + idx * 0.15 }}
              className="bg-charcoal border border-cream/10 p-10 hover:border-gold/30 transition-colors duration-500"
            >
              <svg className="w-8 h-8 text-gold/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="font-serif text-xl text-cream/80 italic leading-relaxed mb-8">
                {t.quote}
              </p>
              <div className="pt-6 border-t border-cream/10">
                <p className="font-sans text-sm tracking-wider uppercase text-gold">{t.name}</p>
                <p className="text-xs text-cream/40 mt-1">{t.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
