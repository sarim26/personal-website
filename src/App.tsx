import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'

function App() {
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
