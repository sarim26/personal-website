import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  companies: string[];
  bgColor: string;
  textColor: string;
  image: string;
}

const PhotoPopup = ({ isOpen, onClose, testimonial }: { isOpen: boolean; onClose: () => void; testimonial: Testimonial }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative w-[90%] max-w-2xl mx-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Profile Image */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-accent-primary/10">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name and Role */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-black/80 via-black/50 to-transparent rounded-b-2xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">{testimonial.name}</h3>
              <p className="text-sm sm:text-base text-white/70">{testimonial.role}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white/90 hover:bg-black/70 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const Testimonials = () => {
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null)

  const testimonials: Testimonial[] = [
    {
      name: "Jessica Shalek",
      role: "San Francisco",
      quote: "Sarim has been an incredible designer to work with on building our brand and design as a company.",
      companies: ["Square", "Meta"],
      bgColor: "bg-white",
      textColor: "text-black",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Simon Moss",
      role: "New York",
      quote: "Sarim looks at a design challenge with a sharp eye on the goals & empathy for the user.",
      companies: ["Adobe", "Hearst"],
      bgColor: "bg-black",
      textColor: "text-white",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "William Pearce",
      role: "San Francisco",
      quote: "Multiple users have praised the design of our products, crafted by Sarim, & it's easy to see why.",
      companies: ["Google"],
      bgColor: "bg-white",
      textColor: "text-black",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
    }
  ]

  useEffect(() => {
    const panels = gsap.utils.toArray<HTMLElement>('.panel')
    
    // Create ScrollTrigger for the heading visibility
    ScrollTrigger.create({
      trigger: testimonialsRef.current,
      start: "top top",
      end: () => `+=${panels.length * window.innerHeight}`,
      onEnter: () => setIsVisible(true),
      onLeave: () => setIsVisible(false),
      onEnterBack: () => setIsVisible(true),
      onLeaveBack: () => setIsVisible(false)
    })

    // Create ScrollTriggers for panels
    panels.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: "top top",
        pin: true,
        pinSpacing: false,
        onEnter: () => setCurrentSlide(i),
        onEnterBack: () => setCurrentSlide(i)
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <div id="testimonials" ref={testimonialsRef} className="relative">
      {/* Fixed "Clients are saying" heading */}
      <div 
        ref={headingRef}
        className={`fixed top-0 left-0 w-full z-10 pointer-events-none ${isVisible ? 'block' : 'hidden'}`}
      >
        <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8 pt-12 sm:pt-16 md:pt-20">
          <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold transition-colors duration-300 ${testimonials[currentSlide].textColor}/80`}>
            Clients are saying
          </h2>
        </div>
      </div>

      {/* Testimonial Panels */}
      {testimonials.map((testimonial, index) => (
        <div 
          key={testimonial.name}
          className={`panel min-h-screen w-full bg-white relative flex items-center justify-center py-12 sm:py-16 md:py-20 border-t-4 border-accent-orange`}
        >
          <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">            
            {/* Profile */}
            <div className="flex items-center mb-8 sm:mb-12">
              <button
                onClick={() => setSelectedTestimonial(testimonial)}
                className={`group relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden mr-3 sm:mr-4 ring-2 ${testimonial.textColor}/20 hover:ring-opacity-40 transition-all duration-300`}
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </button>
              <div>
                <h3 className={`text-sm sm:text-base font-bold ${testimonial.bgColor === 'bg-black' ? 'text-white' : 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent'}`}>{testimonial.name}</h3>
                <p className={`text-sm sm:text-base ${testimonial.textColor}/60`}>{testimonial.role}</p>
              </div>
            </div>

            {/* Quote */}
            <div className="max-w-4xl">
              <p className={`text-[clamp(1.75rem,4vw,3.5rem)] leading-[1.2] font-bold ${testimonial.textColor}/80 mb-8 sm:mb-12`}>
                {testimonial.quote}
              </p>
            </div>

            {/* Companies */}
            <div className="mt-auto">
              <p className={`text-sm sm:text-base ${testimonial.textColor}/60 mb-3 sm:mb-4`}>{testimonial.name} has been with</p>
              <div className="flex flex-wrap gap-4 sm:gap-6">
                {testimonial.companies.map(company => (
                  <div key={company} className={`text-sm sm:text-base ${testimonial.textColor}/80 font-bold`}>
                    {company}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Photo Popup */}
      {selectedTestimonial && (
        <PhotoPopup
          isOpen={!!selectedTestimonial}
          onClose={() => setSelectedTestimonial(null)}
          testimonial={selectedTestimonial}
        />
      )}
    </div>
  )
}

export default Testimonials 