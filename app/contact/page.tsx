'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Navigation from '@/components/Navigation'
import PageHero from '@/components/PageHero'
import Footer from '@/components/Footer'

export default function ContactPage() {
  const formRef = useRef(null)
  const isInView = useInView(formRef, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '',
    practiceArea: '', description: '', urgency: 'standard'
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to send')

      setSubmitted(true)
    } catch (err) {
      setError('Something went wrong. Please try again or call us directly.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <main>
      <Navigation />
      <PageHero
        eyebrow="Get in Touch"
        title="Schedule a"
        titleItalic="Consultation"
        subtitle="All inquiries are treated with strict confidentiality. Our intake team will respond within one business day. Urgent matters receive same-day attention."
      />

      <section ref={formRef} className="py-24 px-6 lg:px-12 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-moss mb-6 font-sans">Our Offices</p>
              <div className="space-y-8">
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-2 font-sans">New York — Main Office</p>
                  <p className="text-charcoal/70 leading-relaxed">One Financial Center<br />Suite 4200<br />New York, NY 10001</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-2 font-sans">Washington, D.C.</p>
                  <p className="text-charcoal/70 leading-relaxed">1200 K Street NW<br />Suite 800<br />Washington, D.C. 20005</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/10">
              <p className="text-sm tracking-[0.3em] uppercase text-moss mb-6 font-sans">Direct Contact</p>
              <div className="space-y-4 text-charcoal/70">
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-1 font-sans">Main Line</p>
                  <p>+1 (212) 555-8800</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-1 font-sans">After Hours / Urgent</p>
                  <p>+1 (212) 555-8811</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-1 font-sans">General Inquiries</p>
                  <p>info@hargrovecalloway.com</p>
                </div>
                <div>
                  <p className="text-xs tracking-wider uppercase text-gold mb-1 font-sans">New Client Intake</p>
                  <p>intake@hargrovecalloway.com</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/10">
              <p className="text-sm tracking-[0.3em] uppercase text-moss mb-6 font-sans">Office Hours</p>
              <div className="space-y-2 text-charcoal/70 text-sm">
                <div className="flex justify-between">
                  <span>Monday – Friday</span>
                  <span>8:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>By Appointment</span>
                </div>
                <p className="text-xs text-charcoal/40 italic mt-4">Urgent matters handled at any hour.</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-moss text-cream p-16 text-center"
              >
                <div className="w-16 h-16 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl mb-4">Message Received</h3>
                <p className="text-cream/80 leading-relaxed max-w-md mx-auto">
                  Thank you for reaching out. Our intake team will review your matter and contact you shortly. A confirmation has been sent to your email.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-charcoal p-10 lg:p-12 space-y-6">
                <h3 className="font-serif text-2xl text-cream mb-2">New Client Inquiry</h3>
                <p className="text-cream/50 text-sm mb-8">All information submitted is protected by attorney-client privilege.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Full Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream placeholder-cream/30 text-sm"
                      placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Email Address *</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream placeholder-cream/30 text-sm"
                      placeholder="your@email.com" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Phone Number</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream placeholder-cream/30 text-sm"
                      placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Company / Organization</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream placeholder-cream/30 text-sm"
                      placeholder="If applicable" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Practice Area *</label>
                    <select name="practiceArea" required value={formData.practiceArea} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream text-sm">
                      <option value="" className="bg-charcoal">Select area...</option>
                      <option value="corporate" className="bg-charcoal">Corporate Litigation</option>
                      <option value="criminal" className="bg-charcoal">Criminal Defense</option>
                      <option value="real-estate" className="bg-charcoal">Real Estate Law</option>
                      <option value="employment" className="bg-charcoal">Employment Law</option>
                      <option value="ma" className="bg-charcoal">Mergers & Acquisitions</option>
                      <option value="ip" className="bg-charcoal">Intellectual Property</option>
                      <option value="other" className="bg-charcoal">Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Urgency</label>
                    <select name="urgency" value={formData.urgency} onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream text-sm">
                      <option value="standard" className="bg-charcoal">Standard — within a week</option>
                      <option value="soon" className="bg-charcoal">Soon — within 2–3 days</option>
                      <option value="urgent" className="bg-charcoal">Urgent — within 24 hours</option>
                      <option value="emergency" className="bg-charcoal">Emergency — today</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-wider uppercase mb-2 text-cream/70 font-sans">Describe Your Matter *</label>
                  <textarea name="description" required value={formData.description} onChange={handleChange} rows={5}
                    className="w-full px-4 py-3 bg-cream/5 border border-cream/15 focus:border-gold outline-none transition-colors text-cream resize-none placeholder-cream/30 text-sm"
                    placeholder="Please describe your legal matter in as much detail as you are comfortable sharing. All information is strictly confidential." />
                </div>

                {error && (
                  <div className="px-4 py-3 border border-rust/40 bg-rust/10 text-cream/80 text-sm">
                    {error}
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="w-full px-8 py-4 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase hover:bg-cream transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : 'Submit Inquiry'}
                </button>

                <p className="text-xs text-cream/30 text-center italic">
                  Submission of this form does not create an attorney-client relationship.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}