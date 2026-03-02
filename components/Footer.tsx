import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl mb-2">Hargrove & Calloway</h3>
            <p className="text-gold text-[10px] tracking-[0.25em] uppercase mb-6">LLP — Attorneys at Law</p>
            <p className="text-cream/60 leading-relaxed mb-6 max-w-md">
              Distinguished legal counsel for individuals and businesses since 1987. When the stakes are highest, we are at our best.
            </p>
            <p className="text-xs text-cream/30 italic">
              Attorney Advertising. Past results do not guarantee future outcomes.
            </p>
          </div>

          <div>
            <h4 className="font-sans text-sm tracking-wider uppercase mb-6 text-gold">The Firm</h4>
            <ul className="space-y-3 text-cream/60">
              <li><Link href="/about" className="hover:text-cream transition-colors duration-300">About Us</Link></li>
              <li><Link href="/attorneys" className="hover:text-cream transition-colors duration-300">Our Attorneys</Link></li>
              <li><Link href="/practice-areas" className="hover:text-cream transition-colors duration-300">Practice Areas</Link></li>
              <li><Link href="/results" className="hover:text-cream transition-colors duration-300">Results</Link></li>
              <li><Link href="/contact" className="hover:text-cream transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-sm tracking-wider uppercase mb-6 text-gold">Contact</h4>
            <ul className="space-y-3 text-cream/60 text-sm">
              <li>One Financial Center<br />Suite 4200</li>
              <li>New York, NY 10001</li>
              <li className="pt-2">+1 (212) 555-8800</li>
              <li>info@hargrovecalloway.com</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-cream/40">
          <p>&copy; 2024 Hargrove & Calloway LLP. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-cream transition-colors duration-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-cream transition-colors duration-300">Disclaimer</Link>
            <Link href="#" className="hover:text-cream transition-colors duration-300">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
