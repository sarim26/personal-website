import { useForm, ValidationError } from '@formspree/react'

const Contact = () => {
  const [state, handleSubmit] = useForm("mvgqzqkw")

  return (
    <div className="min-h-screen w-full bg-[#FAFAFA] relative flex items-center justify-center py-12 sm:py-16 md:py-20">
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-black/80 mb-8 sm:mb-10 md:mb-12">
            Have a question?
          </h2>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            {/* Contact Form */}
            <div className="bg-white shadow-xl rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-black/5">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-black/70 mb-1.5 sm:mb-2 font-space text-sm sm:text-base">Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#FAFAFA] border border-black/10 rounded-lg focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/30 text-black font-space transition-all duration-300 text-sm sm:text-base"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-black/70 mb-1.5 sm:mb-2 font-space text-sm sm:text-base">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#FAFAFA] border border-black/10 rounded-lg focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/30 text-black font-space transition-all duration-300 text-sm sm:text-base"
                    placeholder="john@example.com"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 mt-1 text-xs sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-black/70 mb-1.5 sm:mb-2 font-space text-sm sm:text-base">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#FAFAFA] border border-black/10 rounded-lg focus:outline-none focus:border-black/30 focus:ring-1 focus:ring-black/30 text-black font-space transition-all duration-300 text-sm sm:text-base"
                    placeholder="Tell me about your project..."
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 mt-1 text-xs sm:text-sm" />
                </div>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-black text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-black/90 transition-all disabled:opacity-50 disabled:hover:bg-black font-space relative overflow-hidden group text-sm sm:text-base"
                >
                  <span className="relative z-10">
                    {state.submitting ? "Sending..." : "Send Message_"}
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
                {state.succeeded && (
                  <div className="text-green-600 mt-4 font-space text-center text-sm sm:text-base">
                    Message received! I'll respond shortly.
                  </div>
                )}
              </form>
            </div>

            {/* Quick Connect */}
            <div className="bg-white shadow-xl rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-black/5">
              <h3 className="text-black/80 text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 font-orbitron">Quick Connect</h3>
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <p className="text-black/60 font-space group text-sm sm:text-base">
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                    Email: <a href="mailto:shksarim26@gmail.com" className="text-black hover:text-black/70 transition-colors">shksarim26@gmail.com</a>
                  </span>
                </p>
                <p className="text-black/60 font-space group text-sm sm:text-base">
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                    Phone: <a href="tel:+917506060373" className="text-black hover:text-black/70 transition-colors">+91 750 606 0373</a>
                  </span>
                </p>
              </div>
              <a
                href="https://wa.me/917506060373"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center w-full bg-[#25D366] bg-opacity-90 hover:bg-opacity-100 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium transition-all hover:shadow-lg font-space overflow-hidden relative text-sm sm:text-base"
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="relative z-10">Connect via WhatsApp_</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact 