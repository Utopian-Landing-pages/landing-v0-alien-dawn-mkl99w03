import Header from '@/components/header'
import Hero from '@/components/hero'
import Features from '@/components/features'
import Cta from '@/components/cta'
import Faq from '@/components/faq'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Cta />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
