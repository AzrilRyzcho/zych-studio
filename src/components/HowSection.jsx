import { motion } from 'framer-motion'

export default function HowSection() {
  const steps = [
    {
      number: '01',
      icon: 'edit_note',
      title: 'Write Your Script',
      description:
        'Start with your story. Write dialogue, describe scenes, or upload an existing screenplay. Our AI understands narrative structure and pacing.',
    },
    {
      number: '02',
      icon: 'face',
      title: 'Design Characters',
      description:
        'Create your cast with our character designer. Define appearances, expressions, and outfits. The AI locks in consistency for every future panel.',
    },
    {
      number: '03',
      icon: 'dashboard_customize',
      title: 'Choose Layout & Style',
      description:
        'Pick from dynamic panel layouts or create your own. Select an art style or blend multiple styles. Set the mood with color palettes and lighting.',
    },
    {
      number: '04',
      icon: 'auto_fix_high',
      title: 'Generate & Refine',
      description:
        'Hit generate and watch your comic come to life. Fine-tune individual panels, adjust compositions, and iterate until every frame is perfect.',
    },
  ]

  return (
    <section id="how" className="py-24 relative scroll-mt-24">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-container/5 via-secondary-container/10 to-secondary-container/5 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-[20px] lg:px-[64px] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-label-sm text-secondary uppercase tracking-[0.3em] mb-4 block">
            How It Works
          </span>
          <h2 className="text-headline-xl md:text-[56px] leading-tight text-on-surface mb-6">
            From Script to Comic in Minutes
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Four simple steps to transform your ideas into professional comic panels.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Animated Connection line (desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-secondary-container/20 via-secondary to-secondary-container/20 origin-left"
          />

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center text-center group relative cursor-pointer"
            >
              {/* Step number circle */}
              <div className="relative mb-6">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 rounded-full bg-surface-container border-2 border-secondary-container/30 flex items-center justify-center group-hover:border-secondary group-hover:shadow-[0_0_25px_rgba(255,179,173,0.3)] transition-all duration-300 relative z-10"
                >
                  <span className="material-symbols-outlined text-secondary text-[28px]">
                    {step.icon}
                  </span>
                </motion.div>
                {/* Step number badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 + 0.3, type: 'spring' }}
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-secondary text-on-secondary text-[10px] font-bold flex items-center justify-center z-20 shadow-md"
                >
                  {step.number}
                </motion.div>
              </div>

              <h3 className="font-['Clash_Display','Archivo_Black',sans-serif] font-semibold text-[18px] text-on-surface mb-3 group-hover:text-secondary transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
