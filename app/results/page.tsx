'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Navigation from '@/components/Navigation'
import PageHero from '@/components/PageHero'
import Footer from '@/components/Footer'
import Link from 'next/link'

const results = [
  {
    amount: '$847M',
    type: 'Verdict',
    area: 'Corporate Litigation',
    description: 'Represented shareholders in a class action against a pharmaceutical company for securities fraud following deliberate misrepresentation of clinical trial data. The jury returned the largest verdict in the firm\'s history.',
    year: '2023',
  },
  {
    amount: 'Acquittal',
    type: 'Not Guilty',
    area: 'Criminal Defense',
    description: 'Secured a full acquittal for a Fortune 500 executive facing 12 federal counts of wire fraud and money laundering. After a 6-week trial, the jury returned not guilty on all counts after just three hours of deliberation.',
    year: '2022',
  },
  {
    amount: '$220M',
    type: 'Settlement',
    area: 'Real Estate Law',
    description: 'Negotiated a $220 million settlement on behalf of a real estate developer whose property rights were wrongfully interfered with by a competing developer in a scheme that spanned three states.',
    year: '2022',
  },
  {
    amount: 'Reversed',
    type: 'Appellate Victory',
    area: 'Criminal Defense',
    description: 'Successfully appealed a client\'s conviction in the Second Circuit Court of Appeals, establishing new precedent on the admissibility of digital evidence. The client was released after serving 18 months of a 12-year sentence.',
    year: '2021',
  },
  {
    amount: '$115M',
    type: 'Verdict',
    area: 'Employment Law',
    description: 'Won a $115 million jury verdict for a class of employees who were subjected to systematic discrimination and denied promotions over a decade. One of the largest employment verdicts in New York state history.',
    year: '2021',
  },
  {
    amount: '$3.2B',
    type: 'Transaction',
    area: 'Mergers & Acquisitions',
    description: 'Advised the acquirer in a $3.2 billion acquisition of a regional healthcare network, navigating complex antitrust review, regulatory approvals, and post-close integration disputes over an 18-month period.',
    year: '2020',
  },
  {
    amount: '$68M',
    type: 'Settlement',
    area: 'Intellectual Property',
    description: 'Represented a mid-size technology company in a patent infringement dispute against a global competitor. Settled for $68 million after filing for preliminary injunction and securing favorable claim construction ruling.',
    year: '2020',
  },
  {
    amount: 'Dismissed',
    type: 'Full Dismissal',
    area: 'Corporate Litigation',
    description: 'Successfully moved to dismiss all claims in a $400 million breach of contract action against our client, a private equity fund. The court adopted our arguments in full, finding no actionable breach as a matter of law.',
    year: '2019',
  },
]

export default function ResultsPage() {
  return (
    <main>
      <Navigation />
      <PageHero
        eyebrow="Track Record"
        title="Results That"
        titleItalic="Matter"
        subtitle="A selection of significant verdicts, settlements, and outcomes achieved for our clients. Past results do not guarantee future outcomes, but they speak to the caliber of our advocacy."
      />

      {/* Stats Banner */}
      <section className="py-20 px-6 lg:px-12 bg-cream border-b border-charcoal/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { figure: '$2B+', label: 'Total Recovered' },
            { figure: '98%', label: 'Success Rate' },
            { figure: '150+', label: 'Verdicts Won' },
            { figure: '37+', label: 'Years of Results' },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="font-serif text-5xl text-charcoal mb-2">{stat.figure}</p>
              <p className="text-sm tracking-wider uppercase text-moss font-sans">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-24 px-6 lg:px-12 bg-cream">
        <div className="max-w-7xl mx-auto space-y-4">
          {results.map((result, idx) => (
            <ResultRow key={idx} result={result} idx={idx} />
          ))}
        </div>
      </section>

      <section className="py-24 px-6 lg:px-12 bg-moss text-cream text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Your Case</p>
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">Let Us Fight for You</h2>
          <p className="text-cream/80 mb-10 leading-relaxed">Every result above began with a client who needed help and a conversation that started everything. Yours can too.</p>
          <Link href="/contact" className="inline-block px-10 py-4 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300">
            Begin Your Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function ResultRow({ result, idx }: { result: typeof results[0]; idx: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: idx * 0.04 }}
      className="group bg-white border border-charcoal/5 hover:border-gold/30 hover:shadow-xl transition-all duration-500 overflow-hidden"
    >
      <div className="p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Amount */}
        <div className="lg:col-span-1 border-r-0 lg:border-r border-charcoal/10 pr-0 lg:pr-8">
          <p className="font-serif text-4xl lg:text-5xl text-charcoal group-hover:text-moss transition-colors duration-300 leading-none">
            {result.amount}
          </p>
          <p className="text-xs tracking-[0.2em] uppercase text-rust mt-2 font-sans">{result.type}</p>
          <div className="mt-4 space-y-1">
            <span className="inline-block text-xs px-3 py-1 bg-gold/10 text-gold border border-gold/20 font-sans">
              {result.area}
            </span>
            <p className="text-xs text-charcoal/40 mt-2">{result.year}</p>
          </div>
        </div>

        {/* Description */}
        <div className="lg:col-span-3">
          <p className="text-charcoal/70 leading-relaxed text-lg">{result.description}</p>
        </div>
      </div>
      <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-gold to-rust transition-all duration-700" />
    </motion.div>
  )
}
