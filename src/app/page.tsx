import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WhyPrevention from '@/components/WhyPrevention'
import Services from '@/components/Services'
import Technology from '@/components/Technology'
import About from '@/components/About'
import Process from '@/components/Process'
import ForWho from '@/components/ForWho'
import Testimonials from '@/components/Testimonials'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <WhyPrevention />
      <Services />
      <Technology />
      <About />
      <Process />
      <ForWho />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Blog />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
