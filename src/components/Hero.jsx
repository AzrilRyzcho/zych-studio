import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOGO_URL = '/zych_logo.png'

const POSTERS = [
  { src: '/poster1.jpg', tag: 'Ghost Samurai', title: 'Walking Through Whispers' },
  { src: '/poster2.jpg', tag: 'Fresh Sprite', title: 'Product Advertisement' },
  { src: '/poster3.jpg', tag: 'Hitori Gotoh', title: 'Waifu of the Day #12' },
  { src: '/poster4.jpg', tag: 'Fight King Pro', title: 'Leverless Edition' },
  { src: '/poster5.jpg', tag: 'Bocchi Guitar Hero', title: 'Vintage Manga Poster' },
  { src: '/poster6.jpg', tag: 'ZSP Spec', title: 'ZEROSTATION Portable' },
  { src: '/poster7.jpg', tag: 'Otaku Playlist', title: 'ASCII Party Edition' },
  { src: '/poster8.jpg', tag: 'Persona 3 Reload', title: 'Memento Mori' },
  { src: '/poster9.jpg', tag: 'Dating SZN', title: 'Y2K Pop Aesthetics' },
  { src: '/poster10.jpg', tag: 'Urban Cyber', title: 'Industrial Pink Spray' },
  { src: '/poster11.jpg', tag: 'Tokyo Metropolitan', title: 'The Capital of Japan' },
]

export default function Hero() {
  const [posterIdx, setPosterIdx] = useState(0)

  const nextPoster = () => {
    setPosterIdx((prev) => (prev + 1) % POSTERS.length)
  }

  const current = POSTERS[posterIdx]
  const backItem = POSTERS[(posterIdx + 1) % POSTERS.length]

  return (
    <div className="w-full mb-8 relative">
      {/* Top row — editorial layout */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-8">
        {/* Left: Logo mark + Title */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end gap-5"
        >
          <img
            alt="Zych Studio Logo"
            className="h-16 md:h-22 w-auto object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            src={LOGO_URL}
          />
          <div className="flex flex-col">
            <span className="text-on-surface-variant text-[11px] uppercase tracking-[0.35em] mb-1">
              Creative Studio
            </span>
            <div className="h-px w-16 bg-gradient-to-r from-secondary to-transparent" />
          </div>
        </motion.div>

        {/* Right: Tagline */}
        <motion.p
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-on-surface-variant text-body-md max-w-xs text-right hidden md:block leading-snug"
        >
          Visual storytelling<br />
          through design & AI.
        </motion.p>
      </div>

      {/* Main content grid: Left Headline + Right Interactive Artwork Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-4">
        {/* Left Column: Heading & Intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative"
        >
          <h1 className="font-['Clash_Display','Archivo_Black',sans-serif] font-bold text-[clamp(36px,6.5vw,72px)] leading-[0.95] tracking-tight text-on-surface">
            <span className="block">We craft</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary to-secondary">
              stunning posters
            </span>
            <span className="block text-on-surface-variant font-light text-[clamp(24px,4vw,46px)]">
              & visual identities.
            </span>
          </h1>

          <p className="mt-6 text-body-md text-on-surface-variant/80 max-w-lg leading-relaxed">
            High-concept poster design, custom graphic illustration, and visual narrative creation.
            Click the card to switch artworks.
          </p>
        </motion.div>

        {/* Right Column: Interactive Click-to-Switch Poster Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end"
        >
          {/* Ambient Glow */}
          <div className="absolute w-64 h-64 bg-secondary/20 blur-[100px] rounded-full pointer-events-none -z-10" />

          {/* Interactive Stacked Poster Card Showcase */}
          <motion.div
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={nextPoster}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            className="relative group cursor-pointer select-none"
            title="Click to switch poster"
          >
            {/* Glow Border Gradient */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-secondary/40 to-primary/20 rounded-2xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-500" />

            {/* Back Poster (Stacked behind) */}
            <div className="absolute -top-3 -right-3 w-48 h-64 md:w-56 md:h-76 rounded-2xl overflow-hidden border border-white/10 opacity-40 rotate-6 transform scale-95 shadow-lg hidden sm:block">
              <AnimatePresence mode="wait">
                <motion.img
                  key={backItem.src}
                  src={backItem.src}
                  alt={backItem.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Main Interactive Poster Card */}
            <div className="relative w-56 h-76 md:w-64 md:h-88 rounded-2xl overflow-hidden border border-white/15 bg-surface-container/80 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.6)] group-hover:border-secondary/60 transition-colors duration-300">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.05, rotate: 2 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full relative"
                >
                  <img
                    src={current.src}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Top Right Click Counter Indicator */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                    <span className="material-symbols-outlined text-[12px] text-secondary animate-pulse">touch_app</span>
                    <span className="text-[10px] uppercase tracking-widest text-white font-semibold">
                      {posterIdx + 1} / {POSTERS.length}
                    </span>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 flex flex-col justify-end">
                    <span className="text-label-sm text-secondary uppercase tracking-widest text-[10px]">{current.tag}</span>
                    <span className="font-['Clash_Display','Archivo_Black',sans-serif] text-white font-semibold text-body-md">
                      {current.title}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom info strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex items-center gap-6 mt-8 pt-6 border-t border-white/[0.06]"
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
          <span className="text-[11px] text-on-surface-variant uppercase tracking-[0.2em]">
            Portfolio
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="text-[11px] text-on-surface-variant uppercase tracking-[0.2em]">
            Scroll to explore
          </span>
        </div>
        <div className="hidden md:flex items-center gap-2 ml-auto">
          <span className="text-[11px] text-on-surface-variant uppercase tracking-[0.2em]">
            2024 — Present
          </span>
        </div>
      </motion.div>
    </div>
  )
}
