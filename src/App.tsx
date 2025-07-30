import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'

function App() {
  useEffect(() => {
    // OPTION 1: BLAZING FAST - No Lenis, pure native scrolling
    document.documentElement.style.scrollBehavior = 'smooth'
    
    // OPTION 2: If you want Lenis back later, uncomment below and comment above
    /*
    const lenis = new Lenis({
      duration: 0.2, // Super fast
      wheelMultiplier: 0.5, // Much more responsive
      touchMultiplier: 0.8,
      syncTouch: false, // Better trackpad performance
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
    */
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden bg-black">
      <Navbar />
      <div id="hero">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="projects" className="min-h-screen">
        <Projects />
      </div>
      <Testimonials />
      <FAQ />
      <div id="contact">
        <Contact />
      </div>
    </div>
  )
}

export default App
