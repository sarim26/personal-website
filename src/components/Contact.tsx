import { motion } from 'framer-motion'
import { useForm, ValidationError } from '@formspree/react'

const Contact = () => {
  const [state, handleSubmit] = useForm("mvgqzqkw")

  return (
    <section id="contact" className="py-20 bg-[#0D1322]">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-mono text-tech-blue text-sm tracking-wider mb-4 bg-tech-blue/10 py-1 px-3 rounded-full inline-block"
          >
            CONTACT.init()
          </motion.p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-orbitron">
            Initialize Connection
          </h2>
          <p className="text-tech-gray-light text-lg max-w-2xl mx-auto font-space">
            Ready to start your next project? Contact me for a free consultation 
            and let's discuss how I can help bring your vision to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[#0F1524]/50 backdrop-blur-sm border border-tech-gray-dark rounded-lg p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white mb-2 font-space">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-2 bg-[#0A0F1A]/50 border border-tech-gray-light rounded-lg focus:outline-none focus:border-tech-blue focus:ring-1 focus:ring-tech-blue text-white font-space transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-white mb-2 font-space">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 bg-[#0A0F1A]/50 border border-tech-gray-light rounded-lg focus:outline-none focus:border-tech-blue focus:ring-1 focus:ring-tech-blue text-white font-space transition-all duration-300"
                  placeholder="john@example.com"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 mt-1 text-sm" />
              </div>
              <div>
                <label htmlFor="message" className="block text-white mb-2 font-space">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-2 bg-[#0A0F1A]/50 border border-tech-gray-light rounded-lg focus:outline-none focus:border-tech-blue focus:ring-1 focus:ring-tech-blue text-white font-space transition-all duration-300"
                  placeholder="Tell me about your project..."
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 mt-1 text-sm" />
              </div>
              <motion.button
                type="submit"
                disabled={state.submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-tech-blue text-tech-dark px-8 py-3 rounded-lg font-medium hover:shadow-[0_0_20px_rgba(100,255,218,0.3)] transition-all disabled:opacity-50 disabled:hover:shadow-none font-space"
              >
                {state.submitting ? "Transmitting..." : "Send Message_"}
              </motion.button>
              {state.succeeded && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 mt-4 font-space"
                >
                  Message received! I'll respond shortly.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-[#0F1524]/50 backdrop-blur-sm border border-tech-gray-dark p-8 rounded-lg"
          >
            <h3 className="text-white text-2xl font-semibold mb-6 font-orbitron">Quick Connect_</h3>
            <div className="space-y-4 mb-8">
              <motion.p 
                className="text-tech-gray-light font-space"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Email: <a href="mailto:shksarim26@gmail.com" className="text-tech-blue hover:text-opacity-80 transition-colors">shksarim26@gmail.com</a>
              </motion.p>
              <motion.p 
                className="text-tech-gray-light font-space"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Phone: <a href="tel:+917506060373" className="text-tech-blue hover:text-opacity-80 transition-colors">+91 750 606 0373</a>
              </motion.p>
            </div>
            <motion.a
              href="https://wa.me/917506060373"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center w-full bg-[#25D366] bg-opacity-90 hover:bg-opacity-100 text-white px-8 py-3 rounded-lg font-medium transition-all hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] font-space"
            >
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Connect via WhatsApp_
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact 