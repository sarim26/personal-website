import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Testimonials = () => {
  const testimonialsRef = useRef<HTMLDivElement>(null)

  const testimonials = [
    {
      name: "Jessica Shalek",
      role: "San Francisco",
      quote: "Sarim has been an incredible designer to work with on building our brand and design as a company.",
      companies: ["Square", "Meta"],
      bgColor: "bg-gradient-to-br from-bg via-bg-secondary to-bg",
      textColor: "text-text"
    },
    {
      name: "Simon Moss",
      role: "New York",
      quote: "Sarim looks at a design challenge with a sharp eye on the goals & empathy for the user.",
      companies: ["Adobe", "Hearst"],
      bgColor: "bg-gradient-to-br from-bg-secondary via-bg to-bg-secondary",
      textColor: "text-text"
    },
    {
      name: "William Pearce",
      role: "San Francisco",
      quote: "Multiple users have praised the design of our products, crafted by Sarim, & it's easy to see why.",
      companies: ["Google"],
      bgColor: "bg-gradient-to-br from-bg via-bg-secondary to-bg",
      textColor: "text-text"
    }
  ]

  useEffect(() => {
    // No complex animations needed for the new Serge Studios style layout
    return () => {
      // Clean up any existing scroll triggers
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <div id="testimonials" ref={testimonialsRef} className="relative">
      {/* SERGE STUDIOS STYLE - Single section with all testimonials */}
      <section className="min-h-screen w-full bg-gradient-to-br from-bg via-bg-secondary to-bg relative py-20">
        <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
          
          {/* Section Header - Serge Studios style */}
          <div className="text-center mb-20">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-text mb-6 font-orbitron">
              Clients are <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">saying</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto font-space">
              Working with incredible teams to build exceptional digital experiences.
            </p>
          </div>

          {/* ULTRA RESPONSIVE Testimonials Grid - SLIDING ANIMATIONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ 
                  opacity: 0, 
                  x: index % 2 === 0 ? -60 : 60, // Alternate slide directions
                  y: 30,
                  scale: 0.9
                }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0, 
                  y: 0,
                  scale: 1
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 80
                }}
                viewport={{ once: false, margin: "-10%" }} // Repeat on every scroll
                whileHover={{ 
                  scale: 1.03,
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                {/* Clean testimonial card */}
                <div className="bg-card-gradient rounded-2xl p-8 shadow-soft border border-border-light hover:shadow-medium transition-all duration-500 h-full flex flex-col">
                  
                  {/* Quote - Large and prominent */}
                  <div className="flex-1 mb-8">
                    <blockquote className="text-xl font-space text-text leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>

                  {/* Client info - Bottom aligned */}
                  <div className="border-t border-border-light pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-bold text-text font-space text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-text-secondary font-space">
                          {testimonial.role}
                        </p>
                      </div>
                      
                      {/* Orange accent dot */}
                      <div className="w-3 h-3 bg-orange-gradient rounded-full"></div>
                    </div>

                    {/* Companies - Clean layout */}
                    <div>
                      <p className="text-text-muted text-sm font-space mb-2">
                        {testimonial.name.split(' ')[0]} has been with
                      </p>
                      <div className="flex flex-wrap gap-3">
                        {testimonial.companies.map(company => (
                          <span 
                            key={company} 
                            className="px-3 py-1 bg-orange-gradient-soft rounded-full text-sm font-space font-medium text-accent-orange-dark border border-accent-orange-dark/20"
                          >
                            {company}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA - Serge Studios style */}
          <div className="text-center">
            <div className="inline-flex items-center gap-4 bg-card-gradient rounded-2xl px-8 py-6 shadow-soft border border-border-light">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-orange-gradient rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white"></div>
              </div>
              <div className="text-left">
                <p className="font-space font-semibold text-text">
                  Join amazing clients
                </p>
                <p className="font-space text-text-secondary text-sm">
                  Building the future, one project at a time
                </p>
              </div>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-orange-gradient text-white px-6 py-3 rounded-xl font-space font-semibold hover:shadow-orange transition-all duration-300 ml-4"
              >
                Let's work together
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Testimonials 