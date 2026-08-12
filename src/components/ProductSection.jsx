import { motion } from 'framer-motion'

export default function ProductSection() {
  const features = [
    {
      icon: 'auto_awesome',
      title: 'AI Character Consistency',
      description:
        'Generate the same character across hundreds of panels with perfect consistency. Our AI remembers every detail — from hairstyle to outfit to expression range.',
    },
    {
      icon: 'palette',
      title: 'Style Transfer Engine',
      description:
        'Apply any art style — manga, comic book, watercolor, pixel art — across your entire project with a single click. Mix and match styles effortlessly.',
    },
    {
      icon: 'view_in_ar',
      title: 'Perfect Perspective',
      description:
        'Dynamic camera angles, foreshortening, and depth-of-field — all handled automatically. Every panel maintains impeccable perspective and spatial coherence.',
    },
    {
      icon: 'bolt',
      title: 'Instant Generation',
      description:
        'From script to finished panels in seconds, not hours. Generate entire comic pages with dialogue bubbles, sound effects, and panel layouts simultaneously.',
    },
    {
      icon: 'tune',
      title: 'Granular Control',
      description:
        'Fine-tune every aspect — lighting, mood, composition, color grading. Full control over each panel while maintaining the AI\'s creative coherence.',
    },
    {
      icon: 'movie',
      title: 'Storyboard Mode',
      description:
        'Turn your screenplay or script into a visual storyboard instantly. Plan your entire visual narrative before committing to final art.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <section id="product" className="py-24 relative scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-[20px] lg:px-[64px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-label-sm text-secondary uppercase tracking-[0.3em] mb-4 block">
            What We Offer
          </span>
          <h2 className="text-headline-xl md:text-[56px] leading-tight text-on-surface mb-6">
            Powerful Creative Tools
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Everything you need to create stunning comic panels and visual stories, powered by cutting-edge AI technology.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group p-8 rounded-2xl bg-surface-container/50 border border-secondary-container/10 hover:border-secondary-container/50 hover:bg-surface-container-high/60 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(122,50,47,0.25)]"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-12 h-12 rounded-xl bg-secondary-container/20 flex items-center justify-center mb-5 group-hover:bg-secondary-container/40 transition-colors duration-300"
              >
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  {feature.icon}
                </span>
              </motion.div>
              <h3 className="font-['Clash_Display','Archivo_Black',sans-serif] font-semibold text-[18px] text-on-surface mb-3 group-hover:text-secondary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
