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
  const backgroundRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const content = contentRef.current
    const background = backgroundRef.current
    const heading = headingRef.current
    const button = buttonRef.current

    if (!section || !content || !background || !heading || !button) return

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

    // Background gradient animation
    tl.fromTo(background, 
      { 
        width: "0%",
        opacity: 0 
      },
      {
        width: "100%",
        opacity: 1,
        ease: "power1.inOut"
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
        {/* Background Gradient */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            ref={backgroundRef}
            className="absolute top-0 right-0 h-full w-full bg-gradient-to-r from-bg via-text/20 to-text will-change-transform"
            style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}
          />
        </div>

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
                <div className="mb-4 relative">
                  <div className="absolute inset-0 gradient-to-r from-black to-gray-100 rounded-lg -z-10"></div>
                  <span className="text-text">I create be</span>
                  <span className="text-bg">autiful</span>
                </div>
                <div className="mb-4 relative">
                  <div className="absolute inset-0 gradient-to-r from-bg to-gray-100 rounded-lg -z-10"></div>
                  <span className="text-text">experie</span>
                  <span className="text-bg">nces that</span>
                </div>
                <div className="mb-4">
                  <span className="text-text">delight</span>
                </div>
                <div className="relative">
                  <div className="absolute inset-0 gradient-to-r from-bg to-text rounded-lg -z-10"></div>
                  <span className="text-text">and engag</span>
                  <span className="text-bg">e users</span>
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
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <h3 className="font-orbitron text-xl font-bold text-text sticky top-0 bg-bg py-2">About Me</h3>
          
          {/* Main Bio */}
          <div className="space-y-3">
            <p className="font-space text-base text-text/80">
            I'm a full-stack developer with a global perspective, currently building and shipping projects while preparing to pursue my Computer Science degree. My journey in tech started from curiosity and a love for making ideas real—whether it's crafting fast, clean web apps or designing tools that help people work better.</p>
            <p className="font-space text-base text-text/80">
            Outside of coding, I enjoy exploring ethical hacking, playing guitar, and collaborating on projects like Calley AI, where I've led both frontend and backend development. I believe that clean code, intuitive design, and practical execution can turn simple ideas into tools that genuinely help people.</p>
          </div>

          {/* Interests & Skills */}
          <div className="mt-6">
            <h4 className="font-orbitron text-lg font-semibold text-text mb-3">What I Love</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <h5 className="font-space font-medium text-text mb-2">Interests</h5>
                <ul className="space-y-1.5 text-text/70 text-sm">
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
                <ul className="space-y-1.5 text-text/70 text-sm">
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
          <div className="mt-6 pt-4 border-t border-text/10">
            <h4 className="font-orbitron text-lg font-semibold text-text mb-3">Connect With Me</h4>
            <div className="flex items-center gap-3">
              <a 
                href="https://github.com/sarim26" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-text/5 hover:bg-text/10 transition-colors"
              >
                <svg className="w-5 h-5 text-text" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/sarim-shaikh-4385a3231" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-text/5 hover:bg-text/10 transition-colors"
              >
                <svg className="w-5 h-5 text-text" viewBox="0 0 24 24" fill="currentColor">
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