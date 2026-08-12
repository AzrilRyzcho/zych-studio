import { motion } from 'framer-motion'

const LOGO_URL = '/zych_logo.png'

export default function AboutSection() {
  const stats = [
    { value: '50K+', label: 'Comics Created' },
    { value: '12K+', label: 'Active Creators' },
    { value: '99.7%', label: 'Consistency Rate' },
    { value: '<3s', label: 'Per Panel' },
  ]

  const team = [
    { name: 'Azril Rayzicho', role: 'Founder & CEO', icon: 'person' },
    { name: 'Sophia', role: 'CTO', icon: 'engineering' },
    { name: 'Aria Vynola', role: 'Head of AI', icon: 'psychology' },
    { name: 'Miyukii', role: 'Lead Designer', icon: 'brush' },
  ]

  return (
    <section id="about" className="py-24 relative scroll-mt-24">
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
            About Us
          </span>
          <h2 className="text-headline-xl md:text-[56px] leading-tight text-on-surface mb-6">
            The Studio Behind the Magic
          </h2>
        </motion.div>

        {/* About Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h3 className="font-['Clash_Display','Archivo_Black',sans-serif] font-semibold text-[24px] text-on-surface mb-6">
              Redefining Visual Storytelling
            </h3>
            <p className="text-body-lg text-on-surface-variant leading-relaxed mb-6">
              ZychStudio was born from a simple belief: everyone has a story worth telling,
              and no one should be held back by the inability to draw. We combine cutting-edge
              AI with deep understanding of visual narrative to democratize comic creation.
            </p>
            <p className="text-body-lg text-on-surface-variant leading-relaxed mb-8">
              Our team of artists, engineers, and storytellers work together to build tools
              that respect the craft while making it accessible. Every algorithm is trained
              not just on images, but on the principles of sequential art — timing, composition,
              and emotional impact.
            </p>
            <div className="flex items-center gap-4">
              <motion.img
                whileHover={{ rotate: 5, scale: 1.05 }}
                alt="Zych Studio Logo"
                className="h-10 w-auto object-contain cursor-pointer"
                src={LOGO_URL}
              />
              <div>
                <div className="text-on-surface font-semibold">Founded 2023</div>
                <div className="text-on-surface-variant text-label-sm">Jakarta, Indonesia</div>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, type: 'spring' }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="p-6 rounded-2xl bg-surface-container/50 border border-secondary-container/10 flex flex-col items-center justify-center text-center hover:border-secondary-container/40 hover:bg-surface-container-high/60 transition-all duration-300 shadow-md cursor-pointer"
              >
                <span className="font-['Clash_Display','Archivo_Black',sans-serif] font-bold text-[36px] md:text-[42px] text-transparent bg-clip-text bg-gradient-to-b from-secondary to-on-secondary-container mb-2">
                  {stat.value}
                </span>
                <span className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h3 className="font-['Clash_Display','Archivo_Black',sans-serif] font-semibold text-[24px] text-on-surface">
            Meet the Team
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col items-center text-center p-6 rounded-2xl hover:bg-surface-container/40 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="w-20 h-20 rounded-full bg-surface-container-high border border-secondary-container/20 flex items-center justify-center mb-4 group-hover:border-secondary group-hover:shadow-[0_0_20px_rgba(255,179,173,0.3)] transition-all duration-300"
              >
                <span className="material-symbols-outlined text-on-surface-variant text-[32px] group-hover:text-secondary transition-colors">
                  {member.icon}
                </span>
              </motion.div>
              <h4 className="text-on-surface font-semibold text-[16px] mb-1 group-hover:text-secondary transition-colors">
                {member.name}
              </h4>
              <span className="text-on-surface-variant text-label-sm uppercase tracking-wider">
                {member.role}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
