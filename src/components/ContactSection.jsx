import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: 'mail', label: 'Email', value: 'hello@zychstudio.ai' },
    { icon: 'location_on', label: 'Location', value: 'Jakarta, Indonesia' },
    { icon: 'schedule', label: 'Hours', value: 'Mon–Fri, 09:00–18:00 WIB' },
  ]

  const socialIcons = ['share', 'mail', 'chat_bubble', 'public']

  return (
    <section id="contact" className="py-24 relative scroll-mt-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary-container/5 via-secondary-container/10 to-secondary-container/5 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-[20px] lg:px-[64px] relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-label-sm text-secondary uppercase tracking-[0.3em] mb-4 block">
            Get In Touch
          </span>
          <h2 className="text-headline-xl md:text-[56px] leading-tight text-on-surface mb-6">
            Let's Create Together
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Have a question, a project idea, or just want to say hello? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-surface-container/50 border border-secondary-container/10 hover:border-secondary-container/40 transition-all duration-300 shadow-md cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    {info.icon}
                  </span>
                </div>
                <div>
                  <div className="text-label-sm text-on-surface-variant uppercase tracking-widest mb-1">
                    {info.label}
                  </div>
                  <div className="text-on-surface font-medium">{info.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <div className="p-5 rounded-2xl bg-surface-container/50 border border-secondary-container/10">
              <div className="text-label-sm text-on-surface-variant uppercase tracking-widest mb-4">
                Follow Us
              </div>
              <div className="flex gap-3">
                {socialIcons.map((icon, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.15, rotate: 8, backgroundColor: 'rgba(122, 50, 47, 0.4)' }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center cursor-pointer transition-colors duration-300"
                  >
                    <span className="material-symbols-outlined text-on-surface-variant text-[20px] hover:text-secondary">
                      {icon}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-secondary/60 focus:shadow-[0_0_0_2px_rgba(255,179,173,0.1)] transition-all duration-200"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-secondary/60 focus:shadow-[0_0_0_2px_rgba(255,179,173,0.1)] transition-all duration-200"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-secondary/60 focus:shadow-[0_0_0_2px_rgba(255,179,173,0.1)] transition-all duration-200"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-label-sm text-on-surface-variant uppercase tracking-widest">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project…"
                className="px-4 py-3 rounded-xl bg-surface-container border border-outline-variant/30 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-secondary/60 focus:shadow-[0_0_0_2px_rgba(255,179,173,0.1)] transition-all duration-200 resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(255,179,173,0.4)' }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full sm:w-auto self-end px-8 py-4 bg-primary text-on-primary rounded-full text-label-sm uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-300 cursor-pointer"
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
