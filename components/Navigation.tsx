'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/practice-areas', label: 'Practice Areas' },
  { href: '/attorneys', label: 'Our Attorneys' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = pathname === '/'

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHome
          ? 'bg-cream/97 backdrop-blur-sm shadow-sm border-b border-charcoal/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="/" className="flex flex-col">
              <span className={`font-serif text-xl font-semibold tracking-wide leading-tight ${
                !isScrolled && isHome ? 'text-cream' : 'text-charcoal'
              }`}>
                Hargrove & Calloway
              </span>
              <span className={`text-[10px] tracking-[0.25em] uppercase font-sans ${
                !isScrolled && isHome ? 'text-gold' : 'text-moss'
              }`}>
                LLP — Attorneys at Law
              </span>
            </Link>
          </motion.div>

          {/* Desktop Nav */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="hidden md:flex items-center space-x-10 font-sans text-sm tracking-wider uppercase"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors duration-300 relative group ${
                  !isScrolled && isHome ? 'text-cream/90 hover:text-gold' : 'text-charcoal hover:text-moss'
                } ${pathname === link.href ? 'text-moss' : ''}`}
              >
                {link.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
            <Link
              href="/contact"
              className={`px-6 py-2.5 text-sm tracking-widest uppercase transition-all duration-300 ${
                !isScrolled && isHome
                  ? 'border border-gold text-gold hover:bg-gold hover:text-charcoal'
                  : 'bg-charcoal text-cream hover:bg-moss'
              }`}
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px transition-all duration-300 ${!isScrolled && isHome ? 'bg-cream' : 'bg-charcoal'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${!isScrolled && isHome ? 'bg-cream' : 'bg-charcoal'} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${!isScrolled && isHome ? 'bg-cream' : 'bg-charcoal'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-cream border-t border-charcoal/10 py-6 space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm tracking-wider uppercase text-charcoal hover:text-moss py-2 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block text-sm tracking-widest uppercase bg-charcoal text-cream px-6 py-3 hover:bg-moss transition-colors text-center"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
