import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initialize smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // GSAP Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(
      '.hero-mask',
      { scaleY: 1 },
      { scaleY: 0, duration: 1.5, transformOrigin: 'top' }
    )
    .fromTo(
      headingRef.current?.children || [],
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2 },
      '-=0.5'
    )
    .fromTo(
      statsRef.current?.children || [],
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
      '-=0.5'
    )

    // Subtle number animation
    gsap.to('.stat-number', {
      backgroundPositionX: '200%',
      duration: 8,
      ease: 'none',
      repeat: -1
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden bg-gradient-to-br from-bg via-bg to-bg/95 px-4 xs:px-6 sm:px-8">
      {/* Subtle grain overlay */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]"></div>
      
      {/* Mask for reveal animation */}
      <div className="hero-mask absolute inset-0 bg-text z-50"></div>

      <div className="max-w-[90rem] mx-auto pt-32 lg:pt-40">
        {/* Main Heading */}
        <h1 
          ref={headingRef}
          className="text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.1] font-bold text-text mb-8"
        >
         
          <div className="overflow-hidden">
            <span className="block">Building, learning,</span>
          </div>
          <div className="overflow-hidden">
            <span className="block">and shipping.</span>
          </div>
        </h1>

        

        {/* Tagline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-text mb-4">"Learning. Building. Shipping."</h3>
          <p className="text-lg text-text/60 max-w-3xl">
            I create intuitive digital experiences that engage users and help businesses grow, 
            while exploring new technologies as a student and founder.
          </p>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center md:text-left"
        >
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-text via-accent-primary to-text bg-[length:200%_100%] bg-clip-text text-transparent mb-2">Student</h3>
            <p className="text-sm text-text/60">Developer & Designer</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-text via-accent-secondary to-text bg-[length:200%_100%] bg-clip-text text-transparent mb-2">A.I.</h3>
            <p className="text-sm text-text/60">Startup Founder</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-text via-accent-hover to-text bg-[length:200%_100%] bg-clip-text text-transparent mb-2">50+</h3>
            <p className="text-sm text-text/60">Projects Completed</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-text via-text/80 to-text bg-[length:200%_100%] bg-clip-text text-transparent mb-2">Global</h3>
            <p className="text-sm text-text/60">Client & User Reach</p>
          </div>
        </div>

        {/* Navigation Buttons - Positioned at bottom */}
        <div className="absolute bottom-12 left-4 xs:left-6 sm:left-8 right-4 xs:right-6 sm:right-8">
          <div className="max-w-[90rem] mx-auto flex justify-between items-center">
            <a 
              href="#contact"
              className="group relative flex items-center space-x-2 text-text transition-colors duration-300"
            >
              <span className="text-lg font-medium relative z-10 group-hover:text-bg transition-colors duration-300">Start Project</span>
              <span className="transform group-hover:translate-x-1 transition-transform duration-300 relative z-10 group-hover:text-bg">→</span>
              <div className="absolute inset-0 bg-text/0 group-hover:bg-text transition-colors duration-300"></div>
            </a>
            <a 
              href="#work"
              className="group relative flex items-center space-x-2 text-text transition-colors duration-300"
            >
              <span className="text-lg font-medium relative z-10 group-hover:text-bg transition-colors duration-300">View Work</span>
              <span className="transform group-hover:translate-x-1 transition-transform duration-300 relative z-10 group-hover:text-bg">→</span>
              <div className="absolute inset-0 bg-text/0 group-hover:bg-text transition-colors duration-300"></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero