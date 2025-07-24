import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import mayalokImage from '../assets/mayalok.png'
import goFreshImage from '../assets/GoFresh.png'
import calleyImage from '../assets/calley.png'
import calleyDashboardImage from '../assets/CalleyDashboard.png'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)

  const projects = [
    {
      title: "DCS Decorations",
      description: "A modern e-commerce platform with seamless user experience",
      image: mayalokImage,
      link: "https://mayalok.com",
      tech: ["Web Design", "Product Design"],
      bgColor: "bg-white"
    },
    {
      title: "Go Fresh",
      description: "Fresh produce delivery platform with real-time tracking",
      image: goFreshImage,
      link: "https://gofresh.world",
      tech: ["Branding", "Web Design"],
      bgColor: "bg-[#B4E9D6]" // Fresh mint green
    },
    {
      title: "Calley AI",
      description: "AI-powered scheduling and automation platform",
      image: calleyImage,
      link: "https://calleyai.tech",
      tech: ["Product Design", "Web Design"],
      bgColor: "bg-[#D8B4E9]" // Soft purple
    },
    {
      title: "Calley Dashboard",
      description: "Advanced analytics and management dashboard",
      image: calleyDashboardImage,
      link: "https://app.calleyai.tech",
      tech: ["Web Design", "Product Design"],
      bgColor: "bg-[#B4C5E9]" // Soft blue
    }
  ]

  useEffect(() => {
    // Enable smooth scrolling
    document.body.style.overflowY = 'scroll'
    document.body.style.overflowX = 'hidden'

    const container = containerRef.current
    const projectsWrapper = projectsRef.current

    if (!container || !projectsWrapper) return

    // Set up horizontal scroll animation
    let ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
        }
      })

      timeline.to(projectsWrapper, {
        x: () => -(projectsWrapper.scrollWidth - window.innerWidth + 32),
        ease: "none",
      })
    })

    return () => {
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-black overflow-hidden"
      id="projects"
    >
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-10 bg-black py-12">
        <div className="max-w-[90rem] mx-auto px-8">
          <h2 className="text-[5.5rem] leading-[1.1] tracking-tight font-bold text-white">
            Show<br />
            not tell
          </h2>
        </div>
      </div>

      {/* Horizontal Scrolling Container */}
      <div 
        ref={projectsRef}
        className="flex items-stretch h-screen pt-[22rem] px-8"
      >
        {/* Projects */}
        {projects.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-20%" }}
            className={`relative w-[45vw] min-w-[600px] flex-shrink-0 mx-4 rounded-2xl overflow-hidden ${project.bgColor} group`}
          >
            {/* Project Content */}
            <div className="relative w-full h-full p-8 flex flex-col">
              {/* Project Image */}
              <div className="w-full h-[60%] mb-8 overflow-hidden rounded-lg">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Project Info */}
              <div className="flex-1 flex flex-col justify-between">
                <h3 className="text-[2.5rem] font-bold text-black mb-4">
                  {project.title}
                </h3>
                
                <div className="flex flex-wrap gap-4">
                  {project.tech.map(tech => (
                    <span 
                      key={tech}
                      className="text-sm text-black/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explore Arrow */}
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-black text-sm flex items-center gap-2">
                  Explore
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export default Projects