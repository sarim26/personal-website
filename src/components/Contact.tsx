import { useForm, ValidationError } from '@formspree/react'
import { motion } from 'framer-motion'

const Contact = () => {
  const [state, handleSubmit] = useForm("mvgqzqkw")

  // Optimized animation variants for better performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.2,
        staggerChildren: 0.05,
        ease: 'easeOut'
      }
    }
  }

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  }

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  }

  return (
    <motion.div 
      className="min-h-screen w-full bg-gradient-to-br from-bg via-bg-secondary to-bg relative flex items-center justify-center py-12 sm:py-16 md:py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {/* Optimized background decoration for performance */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-orange-gradient-soft rounded-full opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-orange-gradient-soft rounded-full opacity-8"></div>
      </div>
      
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced header with smooth animations */}
          <motion.div 
            className="text-center mb-16"
            variants={itemVariants}
          >
            <motion.h2 
              className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-text mb-6 font-orbitron"
              variants={itemVariants}
            >
              Have a <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">question</span>?
            </motion.h2>
            <motion.p 
              className="text-xl text-text-secondary max-w-2xl mx-auto font-space"
              variants={itemVariants}
            >
              Let's discuss your project and bring your ideas to life. I'm always excited to work on new challenges.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {/* Enhanced Contact Form with Serge-style animations */}
            <motion.div 
              className="bg-card-gradient shadow-large rounded-2xl p-6 sm:p-8 border border-border-light hover:shadow-orange-soft serge-hover transition-all duration-500"
              variants={cardVariants}
              whileHover={{
                y: -4,
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-text mb-2 font-orbitron">Send Message</h3>
                <p className="text-text-secondary font-space">Fill out the form below and I'll get back to you soon.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-text font-space font-medium">Name *</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:outline-none focus:border-accent-orange-dark focus:ring-2 focus:ring-accent-orange-dark/20 text-text font-space transition-all duration-300 hover:border-border-light"
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-text font-space font-medium">Email *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:outline-none focus:border-accent-orange-dark focus:ring-2 focus:ring-accent-orange-dark/20 text-text font-space transition-all duration-300 hover:border-border-light"
                    placeholder="your@email.com"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 mt-1 text-sm font-space" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-text font-space font-medium">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-bg-secondary border border-border rounded-xl focus:outline-none focus:border-accent-orange-dark focus:ring-2 focus:ring-accent-orange-dark/20 text-text font-space transition-all duration-300 hover:border-border-light resize-none"
                    placeholder="Tell me about your project, timeline, and requirements..."
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 mt-1 text-sm font-space" />
                </div>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-orange-gradient text-white px-8 py-4 rounded-xl font-semibold hover:shadow-orange transition-all disabled:opacity-50 disabled:cursor-not-allowed font-space relative overflow-hidden group text-lg"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {state.submitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
                {state.succeeded && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-green-700">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="font-space font-medium">Message sent successfully!</span>
                    </div>
                    <p className="text-green-600 mt-1 text-sm font-space">I'll respond within 24 hours.</p>
                  </div>
                )}
              </form>
            </motion.div>

            {/* Enhanced Quick Connect with smooth animations */}
            <motion.div 
              className="space-y-8"
              variants={itemVariants}
            >
              {/* Contact Info Card */}
              <motion.div 
                className="bg-card-gradient shadow-large rounded-2xl p-8 border border-border-light serge-hover"
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                <h3 className="text-2xl font-bold text-text mb-6 font-orbitron">Get in Touch</h3>
                
                <div className="space-y-6">
                  <a href="mailto:contact@sarimshaikh.dev" className="group flex items-center gap-4 p-4 rounded-xl bg-orange-gradient-soft hover:bg-orange-gradient-soft/70 transition-all duration-300">
                    <div className="w-12 h-12 bg-orange-gradient rounded-xl flex items-center justify-center shadow-orange-soft group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-space font-semibold text-text">Email</p>
                      <p className="text-text-secondary text-sm">contact@sarimshaikh.dev</p>
                    </div>
                  </a>

                  <a href="tel:+917506060373" className="group flex items-center gap-4 p-4 rounded-xl bg-orange-gradient-soft hover:bg-orange-gradient-soft/70 transition-all duration-300">
                    <div className="w-12 h-12 bg-orange-gradient rounded-xl flex items-center justify-center shadow-orange-soft group-hover:scale-110 transition-transform duration-300">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-space font-semibold text-text">Phone</p>
                      <p className="text-text-secondary text-sm">+91 750 606 0373</p>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Social Links Card with smooth animations */}
              <motion.div 
                className="bg-card-gradient shadow-large rounded-2xl p-8 border border-border-light serge-hover"
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                <h4 className="text-xl font-bold text-text mb-6 font-orbitron">Follow Me</h4>
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="https://github.com/sarim26" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-bg-secondary hover:bg-orange-gradient-soft serge-hover transition-all duration-500"
                  >
                    <svg className="w-6 h-6 text-text group-hover:text-accent-orange-dark transition-colors" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    <span className="font-space font-medium text-text group-hover:text-accent-orange-dark transition-colors">GitHub</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/sarim-shaikh-4385a3231" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-bg-secondary hover:bg-orange-gradient-soft serge-hover transition-all duration-500"
                  >
                    <svg className="w-6 h-6 text-text group-hover:text-accent-orange-dark transition-colors" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                    <span className="font-space font-medium text-text group-hover:text-accent-orange-dark transition-colors">LinkedIn</span>
                  </a>
                </div>
              </motion.div>

              {/* WhatsApp CTA with smooth animations */}
              <motion.div 
                className="bg-card-gradient shadow-large rounded-2xl p-8 border border-border-light serge-hover"
                variants={cardVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                <h4 className="text-xl font-bold text-text mb-4 font-orbitron">Quick Chat</h4>
                <p className="text-text-secondary mb-6 font-space">Need immediate assistance? Let's chat on WhatsApp.</p>
                <motion.a
                  href="https://wa.me/917506060373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center w-full bg-[#25D366] text-white px-6 py-4 rounded-xl font-semibold transition-all hover:shadow-lg font-space overflow-hidden relative"
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                  <svg className="w-6 h-6 mr-3 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span className="relative z-10">Chat on WhatsApp</span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact 