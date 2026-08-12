import { motion } from 'framer-motion'

export default function CTASection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mt-12 pt-10 border-t border-white/[0.06]"
    >
      <p className="text-body-lg text-on-surface-variant max-w-lg leading-relaxed">
        From concept to finished artwork — we bring your visual stories
        to life with precision, style, and a touch of AI magic.
      </p>
      <div className="flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255,179,173,0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollTo('contact')}
          className="px-7 py-3.5 bg-primary text-on-primary rounded-full text-label-sm uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-300 cursor-pointer"
        >
          Get Started
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollTo('product')}
          className="px-7 py-3.5 bg-transparent border border-outline/40 text-on-surface rounded-full text-label-sm uppercase tracking-widest hover:text-secondary hover:border-secondary/40 transition-all duration-300 cursor-pointer"
        >
          View Work
        </motion.button>
      </div>
    </motion.div>
  )
}
