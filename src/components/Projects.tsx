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
      bgColor: "bg-text text-bg" // Dark background with light text
    },
    {
      title: "Go Fresh",
      description: "Fresh produce delivery platform with real-time tracking",
      image: goFreshImage,
      link: "https://gofresh.world",
      tech: ["Branding", "Web Design"],
      bgColor: "bg-bg text-text" // Light background with dark text
    },
    {
      title: "Calley AI",
      description: "AI-powered scheduling and automation platform",
      image: calleyImage,
      link: "https://calleyai.tech",
      tech: ["Product Design", "Web Design"],
      bgColor: "bg-text text-bg" // Dark background with light text
    },
    {
      title: "Calley Dashboard",
      description: "Advanced analytics and management dashboard",
      image: calleyDashboardImage,
      link: "https://app.calleyai.tech",
      tech: ["Web Design", "Product Design"],
      bgColor: "bg-bg text-text" // Light background with dark text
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
      // Initial slide-in animation for the entire section
      gsap.fromTo(container, 
        { 
          opacity: 0,
          y: 100 
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "top center",
            scrub: false,
          }
        }
      )

      // Horizontal scroll animation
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

  // Animation variants for project cards
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const projectVariants = {
    hidden: { 
      opacity: 0,
      x: -50,
      y: 50
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  }

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden"
    >
      {/* Fixed Header */}
      <div className="fixed top-0 left-0 w-full z-10 bg-text py-6 sm:py-8 md:py-12">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 md:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-[2.5rem] sm:text-[3.5rem] md:text-[5.5rem] leading-[1.1] tracking-tight font-bold text-bg"
          >
            Show<br />
            not tell
          </motion.h2>
        </div>
      </div>

      {/* Horizontal Scrolling Container */}
      <motion.div 
        ref={projectsRef}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20%" }}
        className="flex items-stretch h-screen pt-[12rem] sm:pt-[16rem] md:pt-[22rem] px-4 sm:px-6 md:px-8"
      >
        {/* Projects */}
        {projects.map((project, index) => (
          <motion.a
            key={project.title}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={projectVariants}
            className={`relative w-[85vw] sm:w-[65vw] md:w-[45vw] min-w-[280px] sm:min-w-[400px] md:min-w-[600px] flex-shrink-0 mx-2 sm:mx-3 md:mx-4 rounded-xl sm:rounded-2xl overflow-hidden ${project.bgColor} group`}
          >
            {/* Project Content */}
            <div className="relative w-full h-full p-4 sm:p-6 md:p-8 flex flex-col">
              {/* Project Image */}
              <div className="w-full h-[50%] sm:h-[55%] md:h-[60%] mb-4 sm:mb-6 md:mb-8 overflow-hidden rounded-lg">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Project Info */}
              <div className="flex-1 flex flex-col justify-between">
                <h3 className="text-xl sm:text-2xl md:text-[2.5rem] font-bold mb-2 sm:mb-3 md:mb-4">
                  {project.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
                  {project.tech.map(tech => (
                    <span 
                      key={tech}
                      className="text-xs sm:text-sm opacity-70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explore Arrow */}
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs sm:text-sm flex items-center gap-2">
                  Explore
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  )
}

export default Projects