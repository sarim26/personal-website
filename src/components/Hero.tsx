import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    // RESTORED ORIGINAL ANIMATIONS with performance optimizations
    let ctx = gsap.context(() => {
      // Use Serge Studios' exact easing curve
      const tl = gsap.timeline({ defaults: { ease: 'cubic-bezier(0.16, 1, 0.3, 1)' } })
      
      // Enable hardware acceleration
      gsap.set(containerRef.current, { force3D: true })
      
      tl.fromTo(
        '.hero-mask',
        { scaleY: 1 },
        { 
          scaleY: 0, 
          duration: 0.8, 
          transformOrigin: 'top', 
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)', // Serge's signature easing
          force3D: true 
        }
      )
      .fromTo(
        headingRef.current?.children || [],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, // Faster with less movement
        '-=0.3'
      )
      .fromTo(
        statsRef.current?.children || [],
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, // Much faster
        '-=0.3'
      )
      // Simplified gradient animation - much lighter
      gsap.to('.stat-number', {
        backgroundPositionX: '200%',
        duration: 4, // Even faster
        ease: 'none',
        repeat: -1
      })
    }, containerRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section ref={containerRef} className="min-h-screen relative overflow-hidden bg-gradient-to-br from-bg via-bg-secondary to-bg/95 px-4 xs:px-6 sm:px-8">
      {/* Orange tint background */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(circle at 85% 85%, rgba(255, 122, 26, 0.15) 0%, rgba(255, 179, 71, 0.08) 35%, rgba(251, 146, 60, 0.05) 65%, transparent 85%)',
        mixBlendMode: 'multiply'
      }}></div>

      {/* Enhanced background with multiple layers */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')]"></div>
      
      {/* Simplified accent overlay for performance */}
      <div className="absolute top-0 right-0 w-1/4 h-1/2 bg-orange-gradient-soft opacity-20"></div>
      
      {/* Mask for reveal animation */}
      <div className="hero-mask absolute inset-0 bg-text z-50"></div>

      <div className="max-w-[90rem] mx-auto pt-32 lg:pt-40 relative z-10">
        {/* Main Heading - SEO Optimized */}
        <h1 
          ref={headingRef}
          className="text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.05] font-bold text-text mb-8 font-orbitron"
          itemScope
          itemType="https://schema.org/Person"
        >
          <div className="overflow-hidden">
            <span className="block">Crafting <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-extrabold">digital</span></span>
          </div>
          <div className="overflow-hidden">
            <span className="block">experiences that</span>
          </div>
          <div className="overflow-hidden">
            <span className="block">make an <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-extrabold">impact.</span></span>
          </div>
        </h1>

        {/* ULTRA RESPONSIVE Enhanced Tagline */}
        <div className="mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center bg-orange-gradient-soft rounded-full px-4 sm:px-6 py-2 sm:py-3 mb-4 sm:mb-6 border border-accent-orange-dark/20">
            <span className="animate-pulse-slow text-xl sm:text-2xl mr-2 sm:mr-3">⚡</span>
            <span className="text-sm sm:text-base lg:text-lg font-semibold font-space">
              Global Web Developer | Full-stack Developer & <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">AI</span> Expert
            </span>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-text-secondary max-w-4xl leading-relaxed font-space">
            Mohammed Sarim Shaikh - <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-semibold">World-class web developer</span> building fast, elegant web products for businesses and startups globally. Specialized in React, Next.js, Python, and AI integration. Focused on creating intuitive digital experiences that engage users and help businesses grow worldwide. Currently exploring the intersection of <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-semibold">AI</span> and modern web development.
          </p>
        </div>

        {/* Enhanced Stats Section */}
        <div 
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          <div className="group">
            <div className="bg-card-gradient rounded-xl p-6 shadow-soft border border-border-light hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <h3 className="stat-number text-3xl font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-3 animate-gradient-x font-orbitron">Student</h3>
              <p className="text-sm text-text-secondary font-space">Developer & Designer</p>
              <div className="w-full h-1 bg-border-light rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-orange-gradient rounded-full w-3/4 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </div>
          <div className="group">
            <div className="bg-card-gradient rounded-xl p-6 shadow-soft border border-border-light hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <h3 className="stat-number text-3xl font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-3 animate-gradient-x font-orbitron">A.I.</h3>
              <p className="text-sm text-text-secondary font-space">Startup Founder</p>
              <div className="w-full h-1 bg-border-light rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-orange-gradient rounded-full w-3/4 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </div>
          <div className="group">
            <div className="bg-card-gradient rounded-xl p-6 shadow-soft border border-border-light hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <h3 className="stat-number text-3xl font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-3 animate-gradient-x font-orbitron">50+</h3>
              <p className="text-sm text-text-secondary font-space">Projects Shipped</p>
              <div className="w-full h-1 bg-border-light rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-orange-gradient rounded-full w-3/4 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </div>
          <div className="group">
            <div className="bg-card-gradient rounded-xl p-6 shadow-soft border border-border-light hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
              <h3 className="stat-number text-3xl font-bold bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent mb-3 animate-gradient-x font-orbitron">Global</h3>
              <p className="text-sm text-text-secondary font-space">Client & User Reach</p>
              <div className="w-full h-1 bg-border-light rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-orange-gradient rounded-full w-3/4 group-hover:w-full transition-all duration-500 ease-out"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced CTA section */}
        <div className="mt-16 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-orange-gradient text-white rounded-full font-space font-semibold text-lg shadow-orange hover:shadow-orange-soft transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10">View My Work</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-transparent border-2 border-accent-orange-dark text-accent-orange-dark rounded-full font-space font-semibold text-lg hover:bg-orange-gradient hover:text-white hover:border-transparent transition-all duration-300"
          >
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero