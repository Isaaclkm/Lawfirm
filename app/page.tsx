import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import PracticeAreasPreview from '@/components/PracticeAreasPreview'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <PracticeAreasPreview />
      <Testimonials />
      <Footer />
    </main>
  )
}
