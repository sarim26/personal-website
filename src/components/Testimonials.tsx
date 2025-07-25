import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Testimonials = () => {
  const testimonialsRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  const testimonials = [
    {
      name: "Jessica Shalek",
      role: "San Francisco",
      quote: "Sarim has been an incredible designer to work with on building our brand and design as a company.",
      companies: ["Square", "Meta"],
      bgColor: "bg-white",
      textColor: "text-black"
    },
    {
      name: "Simon Moss",
      role: "New York",
      quote: "Sarim looks at a design challenge with a sharp eye on the goals & empathy for the user.",
      companies: ["Adobe", "Hearst"],
      bgColor: "bg-black",
      textColor: "text-white"
    },
    {
      name: "William Pearce",
      role: "San Francisco",
      quote: "Multiple users have praised the design of our products, crafted by Sarim, & it's easy to see why.",
      companies: ["Google"],
      bgColor: "bg-white",
      textColor: "text-black"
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
          className={`panel min-h-screen w-full ${testimonial.bgColor} relative flex items-center justify-center py-12 sm:py-16 md:py-20`}
        >
          <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">            
            {/* Profile */}
            <div className="flex items-center mb-8 sm:mb-12">
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${testimonial.textColor}/10 mr-3 sm:mr-4`}></div>
              <div>
                <h3 className={`text-sm sm:text-base font-bold ${testimonial.textColor}/80`}>{testimonial.name}</h3>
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
    </div>
  )
}

export default Testimonials 