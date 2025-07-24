import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import Modal from './Modal'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const image = imageRef.current
    const heading = headingRef.current
    const button = buttonRef.current

    if (!section || !content || !image || !heading || !button) return

    // Create main timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
      }
    })

    // Image parallax and fade
    tl.fromTo(image, 
      { 
        xPercent: 100,
        scale: 1.1,
        opacity: 0 
      },
      {
        xPercent: 0,
        opacity: 1,
        ease: "none" // Remove easing for direct scroll mapping
      }
    )

    // Split text into lines
    const splitHeading = new SplitType(heading, { types: 'lines' })
    const lines = splitHeading.lines || []

    // Animate each line independently
    lines.forEach((line, i) => {
      const wrapper = document.createElement('div')
      wrapper.style.overflow = 'hidden'
      line.parentNode?.insertBefore(wrapper, line)
      wrapper.appendChild(line)

      tl.fromTo(line,
        {
          yPercent: 100,
          opacity: 0
        },
        {
          yPercent: 0,
          opacity: 1,
          ease: "power2.out"
        },
        i * 0.1
      )
    })

    // Button animation
    tl.fromTo(button,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out"
      },
      "-=0.3"
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
      if (splitHeading) splitHeading.revert()
    }
  }, [])

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#FAFAFA]"
    >
      <div 
        ref={contentRef}
        className="relative w-full h-full"
      >
        {/* Background Image */}
        <div 
          ref={imageRef}
          className="absolute top-0 right-0 w-[44%] h-full bg-[#111] will-change-transform"
        />

        {/* Content Container */}
        <div className="relative w-full h-full flex items-center">
          {/* Text Content */}
          <div className="w-full max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
            {/* Centered Heading */}
            <div className="max-w-[65rem] mx-auto pl-0 sm:pl-8 md:pl-16 lg:pl-24">
              <h2 
                ref={headingRef}
                className="relative font-orbitron text-[clamp(2rem,5vw,5rem)] leading-[1.1] font-bold"
              >
                <div className="relative mb-4">
                  <span className="text-text">I create be</span>
                  <div className="inline-block relative">
                    <span className="text-text" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>a</span>
                    <span className="text-white absolute top-0 left-0" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}>a</span>
                  </div>
                  <span className="text-white">utiful</span>
                </div>
                <div className="relative mb-4">
                  <span className="text-text">experienc</span>
                  <div className="inline-block relative">
                    <span className="text-text" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>e</span>
                    <span className="text-white absolute top-0 left-0" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}>e</span>
                  </div>
                  <span className="text-white">s that</span>
                </div>
                <div className="mb-4">
                  <span className="text-text">delight</span>
                </div>
                <div className="relative">
                  <span className="text-text">and engag</span>
                  <div className="inline-block relative">
                    <span className="text-text" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>e</span>
                    <span className="text-white absolute top-0 left-0" style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }}>e </span>
                  </div>
                  <span className="text-white">users</span>
                </div>
              </h2>
            </div>

            {/* Know More Button */}
            <button
              ref={buttonRef}
              onClick={() => setIsModalOpen(true)}
              className="absolute bottom-16 left-8 xs:left-12 sm:left-16 px-6 py-3 bg-text text-bg rounded-full font-space text-lg hover:bg-text/90 transition-colors"
            >
              Know more about me
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="space-y-6">
          <h3 className="font-orbitron text-2xl font-bold text-text">About Me</h3>
          
          {/* Main Bio */}
          <div className="space-y-4">
            <p className="font-space text-lg text-text/80">
            I'm a full-stack developer with a global perspective, currently building and shipping projects while preparing to pursue my Computer Science degree. My journey in tech started from curiosity and a love for making ideas real—whether it’s crafting fast, clean web apps or designing tools that help people work better.</p>
            <p className="font-space text-lg text-text/80">
            Outside of coding, I enjoy exploring ethical hacking, playing guitar, and collaborating on projects like Calley AI, where I’ve led both frontend and backend development. I believe that clean code, intuitive design, and practical execution can turn simple ideas into tools that genuinely help people.</p>
          </div>

          {/* Interests & Skills */}
          <div className="mt-8">
            <h4 className="font-orbitron text-xl font-semibold text-text mb-4">What I Love</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="font-space font-medium text-text mb-2">Interests</h5>
                <ul className="space-y-2 text-text/70">
                  <li className="flex items-center gap-2">
                    <span>🎸</span> Guitar & Music Production
                  </li>
                  <li className="flex items-center gap-2">
                    <span>☕</span> Coffee Enthusiast
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🎮</span> Playing Games
                  </li> 
                  <li className="flex items-center gap-2">
                    <span>💻</span> Coding and Learning
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-space font-medium text-text mb-2">Tech Stack</h5>
                <ul className="space-y-2 text-text/70">
                  <li className="flex items-center gap-2">
                    <span>⚛️</span> React & Next.js
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🐍</span> Python & FastAPI
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🤖</span> AI & Machine Learning
                  </li>
                  <li className="flex items-center gap-2">
                    <span>🔒</span> Cybersecurity
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-6 border-t border-text/10">
            <h4 className="font-orbitron text-xl font-semibold text-text mb-4">Connect With Me</h4>
            <div className="flex items-center gap-4">
              <a 
                href="https://github.com/sarim26" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-text/5 hover:bg-text/10 transition-colors"
              >
                <svg className="w-6 h-6 text-text" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/sarim-shaikh-4385a3231" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-text/5 hover:bg-text/10 transition-colors"
              >
                <svg className="w-6 h-6 text-text" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              
            </div>
          </div>
        </div>
      </Modal>
    </section>
  )
}

export default About