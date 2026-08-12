import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOGO_URL = '/zych_logo.png'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden'

    const startTime = performance.now()
    const duration = 1800 // 1.8 seconds loading animation

    const updateProgress = (now) => {
      const elapsed = now - startTime
      const currentProgress = Math.min(Math.round((elapsed / duration) * 100), 100)
      setProgress(currentProgress)

      if (currentProgress < 100) {
        requestAnimationFrame(updateProgress)
      } else {
        setTimeout(() => {
          setIsDone(true)
          document.body.style.overflow = ''
          if (onComplete) onComplete()
        }, 300)
      }
    }

    requestAnimationFrame(updateProgress)

    return () => {
      document.body.style.overflow = ''
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0.9,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-between p-8 bg-[#0d0e12] text-on-surface select-none"
        >
          {/* Top brand header */}
          <div className="w-full max-w-[1440px] flex justify-between items-center text-[11px] uppercase tracking-[0.3em] text-on-surface-variant/60">
            <span>ZYCh Studio</span>
            <span>Est. 2024</span>
          </div>

          {/* Center Logo + Counter */}
          <div className="flex flex-col items-center justify-center my-auto relative">
            {/* Ambient Backlight Glow */}
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute w-72 h-72 bg-secondary/30 blur-[120px] rounded-full -z-10"
            />

            {/* ZYCh Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <img
                src={LOGO_URL}
                alt="Zych Studio Logo"
                className="h-20 md:h-28 w-auto object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]"
              />
            </motion.div>

            {/* Percentage Display */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-baseline font-['Clash_Display','Archivo_Black',sans-serif] font-bold text-[56px] md:text-[80px] leading-none text-white tracking-tight mb-2"
            >
              <span>{progress}</span>
              <span className="text-[28px] md:text-[40px] text-secondary font-light ml-1">%</span>
            </motion.div>

            {/* Status indicator */}
            <span className="text-label-sm text-on-surface-variant/80 uppercase tracking-[0.35em] text-[11px]">
              Loading Experience…
            </span>

            {/* Minimalist Progress Line */}
            <div className="w-48 md:w-64 h-[2px] bg-white/10 rounded-full mt-6 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-secondary via-primary to-secondary rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Bottom metadata */}
          <div className="w-full max-w-[1440px] flex justify-between items-center text-[10px] uppercase tracking-[0.25em] text-on-surface-variant/40">
            <span>Visual Identities & Art</span>
            <span>Scroll Down to Discover</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
