import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import Carousel3D from './components/Carousel3D'
import CTASection from './components/CTASection'
import ProductSection from './components/ProductSection'
import HowSection from './components/HowSection'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Preloader />
      <Header />

      <main className="w-full pt-16">
        {/* ──────── HOME SECTION ──────── */}
        <section id="home" className="bg-gradient-to-b from-secondary-container/20 to-background scroll-mt-24">
          <div className="flex flex-col w-full relative overflow-hidden bg-background">
            {/* Hero + Carousel + CTA */}
            <div className="max-w-[1440px] mx-auto w-full px-[20px] lg:px-[64px] py-16 flex flex-col items-center relative z-10">
              <Hero />
              <Carousel3D />
              <CTASection />
            </div>

            {/* Studio badge */}
            <div className="absolute bottom-8 right-8 hidden md:flex items-center gap-2 bg-surface-container-low/60 backdrop-blur-sm border border-white/[0.06] px-4 py-2 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              <span className="text-label-sm text-on-surface-variant uppercase tracking-wider">
                ZYCh Studio
              </span>
            </div>

            {/* Ambient gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none z-0" />
          </div>
        </section>

        {/* ──────── PRODUCT SECTION ──────── */}
        <ProductSection />

        {/* ──────── HOW SECTION ──────── */}
        <HowSection />

        {/* ──────── ABOUT SECTION ──────── */}
        <AboutSection />

        {/* ──────── CONTACT SECTION ──────── */}
        <ContactSection />
      </main>

      <Footer />
    </>
  )
}
