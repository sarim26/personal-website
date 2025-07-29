import { useEffect, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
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

    // GSAP Animations with context
    let ctx = gsap.context(() => {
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
      gsap.to('.stat-number', {
        backgroundPositionX: '200%',
        duration: 8,
        ease: 'none',
        repeat: -1
      })
    }, containerRef)

    return () => {
      ctx.revert()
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
            <span className="block">I craft <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">digital</span></span>
          </div>
          <div className="overflow-hidden">
            <span className="block">experiences that</span>
          </div>
          <div className="overflow-hidden">
            <span className="block">make an <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">impact.</span></span>
          </div>
        </h1>

        {/* Animated Tagline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-text mb-4 flex items-center">
            <span className="animate-pulse-slow bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">⚡</span>
            <span className="ml-3">Full-stack Developer & <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">AI</span> Enthusiast</span>
          </h3>
          <p className="text-lg text-text/60 max-w-3xl">
            I build <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">fast, elegant</span> web products while documenting the journey. Focused on creating intuitive digital experiences that engage users and help businesses grow. Currently exploring the intersection of <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">AI</span> and web development.
          </p>
        </div>

        {/* Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center md:text-left"
        >
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-2 animate-gradient-x">Student</h3>
            <p className="text-sm text-text/60">Developer & Designer</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-2 animate-gradient-x">A.I.</h3>
            <p className="text-sm text-text/60">Startup Founder</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-2 animate-gradient-x">50+</h3>
            <p className="text-sm text-text/60">Projects Shipped</p>
          </div>
          <div>
            <h3 className="stat-number text-[2.5rem] font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-2 animate-gradient-x">Global</h3>
            <p className="text-sm text-text/60">Client & User Reach</p>
          </div>
        </div>

        {/* Navigation Buttons - Positioned at bottom */}
        {/* Removed the CTA button and divider */}
      </div>
    </section>
  )
}

export default Hero