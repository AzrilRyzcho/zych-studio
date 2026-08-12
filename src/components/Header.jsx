import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOGO_URL = '/zych_logo.png'

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Product', id: 'product' },
  { label: 'How', id: 'how' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

export default function Header() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-[24px] left-0 right-0 z-50 flex justify-center px-[20px] lg:px-[64px]"
    >
      <div className="h-16 w-full max-w-[1440px] bg-surface/80 backdrop-blur-xl border border-secondary-container/30 rounded-full flex items-center justify-between px-8 shadow-[0_0_20px_rgba(74,14,14,0.2)] hover:border-secondary-container/60 transition-colors duration-300">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollTo('home')}
        >
          <img
            alt="Zych Studio Logo"
            className="h-9 w-auto object-contain"
            src={LOGO_URL}
          />
          <span className="font-['Clash_Display','Archivo_Black',sans-serif] font-bold text-[20px] md:text-[22px] tracking-tight text-on-surface">
            Zych Studio
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2 relative">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative px-4 py-2 uppercase text-label-sm cursor-pointer transition-colors duration-200 ${
                  isActive ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-secondary-container/30 rounded-full border border-secondary/30 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </button>
            )
          })}
        </nav>

        {/* Mobile Menu Button + Profile */}
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden w-8 h-8 flex items-center justify-center text-on-surface cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-on-primary text-[18px]">
              person
            </span>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-[20px] right-[20px] md:hidden bg-surface-container/95 backdrop-blur-xl border border-secondary-container/30 rounded-2xl p-4 flex flex-col gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`py-3 px-4 rounded-xl text-left uppercase transition-colors duration-200 text-label-sm cursor-pointer ${
                  activeSection === link.id
                    ? 'text-primary font-bold bg-secondary-container/20 border border-secondary/30'
                    : 'text-on-surface-variant hover:text-secondary hover:bg-secondary-container/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
