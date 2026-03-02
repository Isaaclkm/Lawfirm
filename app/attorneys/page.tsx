'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Navigation from '@/components/Navigation'
import PageHero from '@/components/PageHero'
import Footer from '@/components/Footer'
import Link from 'next/link'

const attorneys = [
  {
    name: 'Victoria Hargrove',
    title: 'Senior Partner',
    practice: 'Corporate Litigation',
    education: 'J.D., Yale Law School · B.A., Columbia University',
    bio: 'Victoria has tried over 150 cases to verdict, securing landmark rulings in commercial disputes that reshaped how courts interpret contract law. Named to Best Lawyers in America for 18 consecutive years.',
    image: '/images/sarah.jpg',
    awards: ['Best Lawyers in America', 'Super Lawyers — Top 10', 'Chambers USA — Band 1'],
  },
  {
    name: 'Marcus Calloway',
    title: 'Managing Partner',
    practice: 'Criminal Defense',
    education: 'J.D., Harvard Law School · B.S., Georgetown University',
    bio: 'Marcus is one of the foremost federal criminal defense attorneys in the country. His track record includes winning acquittals in multiple high-profile federal trials and securing reversals on appeal in the Second Circuit.',
    image: '/images/marc.jpg',
    awards: ['National Top 100 Trial Lawyers', 'Super Lawyers — Top 50', 'AV Preeminent Rating'],
  },
  {
    name: 'Priya Anand',
    title: 'Partner',
    practice: 'Mergers & Acquisitions',
    education: 'J.D., NYU School of Law · M.B.A., Wharton School',
    bio: 'Priya brings an unusual combination of legal rigor and business acumen to complex transactions. She has advised on over $15 billion in M&A activity and is renowned for her mastery of post-acquisition dispute resolution.',
    image: '/images/pria.jpg',
    awards: ['Rising Star — Super Lawyers', '40 Under 40 — National Law Journal', 'Women in Law Excellence Award'],
  },
  {
    name: 'Thomas Beaumont',
    title: 'Partner',
    practice: 'Real Estate Law',
    education: 'J.D., Georgetown Law · B.A., Princeton University',
    bio: 'Thomas has been at the forefront of major real estate litigation in New York for over two decades, handling disputes involving landmark properties, major developers, and complex zoning challenges that have shaped the city\'s landscape.',
    image: '/images/thomas.jpg',
    awards: ['Best Lawyers in America — Real Estate', 'Super Lawyers', 'Real Estate Forum Top Lawyers'],
  },
  {
    name: 'Elena Vasquez',
    title: 'Senior Associate',
    practice: 'Employment Law',
    education: 'J.D., Columbia Law School · B.A., University of Michigan',
    bio: 'Elena is a tenacious advocate in employment disputes, representing both executives in high-stakes severance negotiations and corporations in complex discrimination litigation. She is known for her strategic approach and meticulous preparation.',
    image: '/images/elena.jpg',
    awards: ['Rising Star — Super Lawyers', '40 Under 40 — Law360'],
  },
  {
    name: 'Daniel Park',
    title: 'Associate',
    practice: 'Intellectual Property',
    education: 'J.D., Stanford Law School · B.S. Computer Science, MIT',
    bio: 'Daniel combines a deep technical background with legal expertise to litigate complex patent and trade secret disputes in the technology sector. Before law school, he worked as a software engineer at a Fortune 100 company.',
    image: '/images/daniel.jpg',
    awards: ['Rising Star — Super Lawyers', 'IP Stars — Recommended Lawyer'],
  },
]

export default function AttorneysPage() {
  return (
    <main>
      <Navigation />
      <PageHero
        eyebrow="The Team"
        title="Our"
        titleItalic="Attorneys"
        subtitle="Exceptional lawyers who bring deep expertise, proven records, and genuine dedication to every client engagement. These are the people who will fight for you."
      />

      <section className="py-24 px-6 lg:px-12 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {attorneys.map((attorney, idx) => (
              <AttorneyCard key={attorney.name} attorney={attorney} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Join the Team */}
      <section className="py-24 px-6 lg:px-12 bg-charcoal text-cream">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4 font-sans">Join Us</p>
            <h2 className="font-serif text-4xl lg:text-5xl mb-6">Careers at<br /><span className="italic">Hargrove & Calloway</span></h2>
            <p className="text-cream/70 leading-relaxed mb-8">
              We are always seeking exceptional legal talent. If you share our commitment to excellence, client service, and integrity, we want to hear from you.
            </p>
            <Link href="/contact" className="inline-block px-8 py-3 border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 text-sm tracking-widest uppercase">
              Inquire About Positions
            </Link>
          </div>
          <div className="space-y-6">
            {['Competitive compensation & benefits', 'Meaningful, high-stakes work', 'Mentorship from named partners', 'Strong culture of professional development'].map((item) => (
              <div key={item} className="flex items-center gap-4 text-cream/80">
                <div className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function AttorneyCard({ attorney, idx }: { attorney: typeof attorneys[0]; idx: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: (idx % 2) * 0.15 }}
      className="group bg-white border border-charcoal/5 hover:border-moss/20 hover:shadow-2xl transition-all duration-500 overflow-hidden"
    >
      <div className="relative h-72 overflow-hidden bg-gradient-to-br from-moss to-charcoal">
        <img
          src={attorney.image}
          alt={attorney.name}
          className="w-full h-full object-cover object-top opacity-70 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-6 left-6">
          <span className="inline-block px-3 py-1 bg-gold/90 text-charcoal text-xs tracking-widest uppercase font-sans">
            {attorney.practice}
          </span>
        </div>
      </div>

      <div className="p-8 space-y-4">
        <div>
          <h3 className="font-serif text-2xl text-charcoal group-hover:text-moss transition-colors duration-300">{attorney.name}</h3>
          <p className="text-sm tracking-wider uppercase text-rust mt-1 font-sans">{attorney.title}</p>
        </div>

        <p className="text-xs text-charcoal/50 font-sans leading-relaxed">{attorney.education}</p>

        <p className="text-charcoal/70 leading-relaxed text-sm">{attorney.bio}</p>

        <div className="pt-4 border-t border-charcoal/10">
          <p className="text-xs tracking-[0.2em] uppercase text-moss mb-3 font-sans">Recognition</p>
          <div className="flex flex-wrap gap-2">
            {attorney.awards.map((award) => (
              <span key={award} className="text-xs px-3 py-1 bg-gold/10 text-charcoal/70 border border-gold/20">
                {award}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
