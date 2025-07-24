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
      description: "A modern e-commerce platform for luxury home decor. Built with Next.js and Shopify, featuring real-time inventory management and AR product previews.",
      image: mayalokImage,
      link: "https://mayalok.com",
      tech: ["React Typescript", "JavaScript", "TailwindCSS", "Node.js"],
      github: "https://github.com/sarim26/DCSDecorations.git",
      bgColor: "bg-text text-bg" // Dark background with light text
    },
    {
      title: "Go Fresh",
      description: "Farm-to-table delivery platform connecting local farmers with consumers. Implemented real-time tracking and inventory management system.",
      image: goFreshImage,
      link: "https://gofresh.world",
      tech: ["React", "Node.js", "Google Firebase"],
      github: "https://github.com/sarim26/Go-Fresh.git",
      bgColor: "bg-bg text-text" // Light background with dark text
    },
    {
      title: "Calley AI",
      description: "AI-powered outreach automation platform. Built with ethical scraping practices and a lightweight front-end stack. Led core architecture design.",
      image: calleyImage,
      link: "https://calleyai.tech",
      tech: ["React", "Python", "TwailwindCSS", "JavaScript"],
      github: "https://github.com/username/calley-ai",
      bgColor: "bg-text text-bg" // Dark background with light text
    },
    {
      title: "Calley Dashboard",
      description: "Advanced analytics dashboard for Calley AI. Features real-time data visualization, campaign tracking, and performance metrics.",
      image: calleyDashboardImage,
      link: "https://app.calleyai.tech",
      tech: ["React", "Python", "Firebase", "Azure OpenAI", "Typescript"],
      github: "https://github.com/username/calley-dashboard",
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
          duration: 0.6, // Reduced from 1 to 0.6 for faster initial animation
          ease: "power2.out",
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
          end: "+=200%", // Reduced from 300% to 200% for more sensitive scrolling
          pin: true,
          scrub: 0.5, // Changed from 1 to 0.5 for more immediate response
          anticipatePin: 1, // Added for smoother pin start
        }
      })

      timeline.to(projectsWrapper, {
        x: () => -(projectsWrapper.scrollWidth - window.innerWidth + 32),
        ease: "power1.out", // Added slight easing for smoother motion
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
      className="relative min-h-screen w-full overflow-hidden pb-[20vh]"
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
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-[2.5rem] font-bold mb-2 sm:mb-3 md:mb-4">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base opacity-80 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {project.tech.map(tech => (
                      <span 
                        key={tech}
                        className="px-3 py-1 text-xs sm:text-sm rounded-full bg-text/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                      </svg>
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>

              {/* Explore Arrow */}
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs sm:text-sm flex items-center gap-2">
                  View Project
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