import { motion } from 'framer-motion'

const LOGO_URL = '/zych_logo.png'

export default function Footer() {
  const scrollToTop = () => {
    document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="w-full bg-surface-container-lowest py-16 mt-20 border-t border-secondary-container/10">
      <div className="max-w-[1440px] mx-auto px-[20px] lg:px-[64px] flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          onClick={scrollToTop}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            alt="Zych Studio Logo"
            className="h-8 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
            src={LOGO_URL}
          />
          <span className="text-on-surface-variant font-['Clash_Display','Archivo_Black',sans-serif] text-body-md hover:text-secondary transition-colors">
            Zych Studio
          </span>
        </motion.div>

        {/* Copyright */}
        <div className="text-on-surface-variant text-label-sm uppercase tracking-widest text-center">
          © 2024 ZychStudio. AI-Driven Creativity.
        </div>

        {/* Social */}
        <div className="flex gap-6">
          <motion.span
            whileHover={{ scale: 1.25, rotate: 10 }}
            whileTap={{ scale: 0.9 }}
            className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-secondary transition-all duration-300"
          >
            share
          </motion.span>
          <motion.span
            whileHover={{ scale: 1.25, rotate: -10 }}
            whileTap={{ scale: 0.9 }}
            className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-secondary transition-all duration-300"
          >
            mail
          </motion.span>
        </div>
      </div>
    </footer>
  )
}
