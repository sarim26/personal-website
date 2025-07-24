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
          <p className="font-space text-lg text-text/80">
            I'm a passionate full-stack developer and University of Greenwich student with a global perspective. From clean code to intuitive design, I help businesses and creators build a powerful online presence while sharing what I learn along the way.
          </p>
          <p className="font-space text-lg text-text/80">
            With a deep understanding of modern web technologies and a keen eye for design, I specialize in creating seamless, user-centric experiences that not only look beautiful but also perform exceptionally well.
          </p>
        </div>
      </Modal>
    </section>
  )
}

export default About