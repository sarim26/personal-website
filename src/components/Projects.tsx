import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Modal from './Modal'
import mayalokImage from '../assets/mayalok.png'
import mayalokHighlightsImage from '../assets/MayalokHighlights.png'
import mayalokCelebsImage from '../assets/MayalokCelebs.png'
import mayalokVideo from '../assets/MayalokVideo.mp4'
import goFreshImage from '../assets/GoFresh.png'
import goFreshDarkModeImage from '../assets/GofreshDarkMode.png'
import goFreshOrdersImage from '../assets/GofreshOrders.png'
import goFreshProductsImage from '../assets/GofreshProducts.png'
import calleyImage from '../assets/calley.png'
import calleyDashboardImage from '../assets/CalleyDashboard.png'
import calleyFeaturesImage from '../assets/CalleyFeatures.png'
import calleyDemoImage from '../assets/CalleyDemo.png'
import calleyBillingImage from '../assets/CalleyBilling.png'
import calleyKnowledgeBaseImage from '../assets/CalleyKnowledgeBase.png'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

interface MediaItem {
  type: 'image' | 'video';
  src: string;
}

interface Project {
  title: string;
  description: string;
  media: MediaItem[];
  link: string;
  tech: string[];
  github: string;
  bgColor: string;
  owner?: string;
  details?: string;
}

const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)

  // Reset media index when project changes
  useEffect(() => {
    setCurrentMediaIndex(0)
  }, [selectedProject])

  const nextMedia = () => {
    if (!selectedProject) return
    setCurrentMediaIndex((prev) => (prev + 1) % selectedProject.media.length)
  }

  const prevMedia = () => {
    if (!selectedProject) return
    setCurrentMediaIndex((prev) => (prev - 1 + selectedProject.media.length) % selectedProject.media.length)
  }

  const projects: Project[] = [
    {
      title: "DCS Decorations",
      description: "A modern e-commerce platform for luxury home decor. Built with Next.js and Shopify, featuring real-time inventory management and AR product previews.",
      media: [
        { type: 'image', src: mayalokImage },
        { type: 'image', src: mayalokHighlightsImage },
        { type: 'image', src: mayalokCelebsImage },
        { type: 'video', src: mayalokVideo }
      ],
      link: "https://mayalok.com",
      tech: ["React Typescript", "JavaScript", "TailwindCSS", "Node.js"],
      github: "https://github.com/sarim26/DCSDecorations.git",
      bgColor: "bg-text text-bg",
      owner: "Maya Lok Interiors",
      details: "Led the development of DCS Decorations' e-commerce platform from concept to launch. Implemented key features including:\n\n- Real-time inventory synchronization with Shopify\n- AR-powered product visualization\n- Custom CMS for content management\n- Integrated payment gateway with multiple options\n- Mobile-first responsive design\n- SEO optimization resulting in 40% organic traffic increase\n\nThe platform successfully processes over 500 orders monthly with a 99.9% uptime."
    },
    {
      title: "Go Fresh",
      description: "Farm-to-table delivery platform connecting local farmers with consumers. Implemented real-time tracking and inventory management system.",
      media: [
        { type: 'image', src: goFreshImage },
        { type: 'image', src: goFreshDarkModeImage },
        { type: 'image', src: goFreshOrdersImage },
        { type: 'image', src: goFreshProductsImage }
      ],
      link: "https://gofresh.world",
      tech: ["React", "Node.js", "Google Firebase"],
      github: "https://github.com/sarim26/Go-Fresh.git",
      bgColor: "bg-bg text-text",
      owner: "Fresh Foods Co.",
      details: "Developed Go Fresh's delivery platform to bridge the gap between local farmers and consumers. Key achievements include:\n\n- Built real-time delivery tracking system\n- Implemented inventory management with predictive analytics\n- Created farmer onboarding and verification system\n- Integrated route optimization for delivery efficiency\n- Developed quality control and rating system\n\nThe platform now serves over 1000 customers and partners with 50+ local farmers."
    },
    {
      title: "Calley AI",
      description: "AI-powered outreach automation platform. Built with ethical scraping practices and a lightweight front-end stack. Led core architecture design.",
      media: [
        { type: 'image', src: calleyImage },
        { type: 'image', src: calleyFeaturesImage },
        { type: 'image', src: calleyDemoImage },
        
      ],
      link: "https://calleyai.tech",
      tech: ["React", "Python", "TwailwindCSS", "JavaScript"],
      github: "https://github.com/username/calley-ai",
      bgColor: "bg-text text-bg",
      owner: "Calley Tech",
      details: "Architected and developed Calley AI's outreach automation platform. Notable features include:\n\n- AI-powered email personalization engine\n- Ethical data collection system\n- Advanced campaign analytics\n- A/B testing framework\n- Integration with major CRM platforms\n- Custom email template builder\n\nThe platform has helped clients achieve 3x higher response rates compared to traditional outreach methods."
    },
    {
      title: "Calley Dashboard",
      description: "Advanced analytics dashboard for Calley AI. Features real-time data visualization, campaign tracking, and performance metrics.",
      media: [
        { type: 'image', src: calleyDashboardImage },
        { type: 'image', src: calleyBillingImage },
        { type: 'image', src: calleyKnowledgeBaseImage }
      ],
      link: "https://app.calleyai.tech",
      tech: ["React", "Python", "Firebase", "Azure OpenAI", "Typescript"],
      github: "https://github.com/username/calley-dashboard",
      bgColor: "bg-bg text-text",
      owner: "Calley Tech",
      details: "Designed and implemented Calley AI's analytics dashboard. Key features include:\n\n- Real-time performance monitoring\n- Custom data visualization components\n- Campaign success prediction models\n- Automated reporting system\n- User behavior analytics\n- Integration with multiple data sources\n\nThe dashboard processes and visualizes data from over 1 million outreach attempts daily."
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
          duration: 0.6,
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
          end: "+=150%", // Reduced from 200% to 150% to make scrolling more sensitive
          pin: true,
          scrub: 0.3, // Reduced from 0.5 to 0.3 for faster response
          anticipatePin: 1,
          snap: {
            snapTo: 1 / (projects.length - 1), // Snap to each project
            duration: { min: 0.2, max: 0.4 }, // Quick but smooth snapping
            ease: "power1.inOut"
          }
        }
      })

      timeline.to(projectsWrapper, {
        x: () => -(projectsWrapper.scrollWidth - window.innerWidth + 32),
        ease: "none", // Removed easing for more direct control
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

  const ProjectDetails = ({ project }: { project: Project }) => {
    return (
      <div className="space-y-6 sm:space-y-8">
        {/* Project Header */}
        <div className="flex flex-col space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">{project.title}</h3>
            <span className="text-sm sm:text-base opacity-70">by {project.owner}</span>
          </div>
          
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.tech.map(tech => (
              <span 
                key={tech}
                className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full bg-text/10 font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Project Media with Navigation */}
        <div className="relative aspect-video w-full overflow-hidden rounded-lg sm:rounded-xl group">
          {project.media[currentMediaIndex].type === 'video' ? (
            <video 
              src={project.media[currentMediaIndex].src}
              controls
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <img 
              src={project.media[currentMediaIndex].src}
              alt={`${project.title} - Media ${currentMediaIndex + 1}`}
              className="w-full h-full object-cover object-top transition-transform duration-500"
            />
          )}
          
          {/* Navigation Controls */}
          {project.media.length > 1 && (
            <>
              {/* Navigation Buttons */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    prevMedia();
                  }}
                  className="p-2 rounded-full bg-text/80 text-bg hover:bg-text transition-colors transform hover:scale-105 opacity-0 group-hover:opacity-100 transition-all duration-200"
                >
                  <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    nextMedia();
                  }}
                  className="p-2 rounded-full bg-text/80 text-bg hover:bg-text transition-colors transform hover:scale-105 opacity-0 group-hover:opacity-100 transition-all duration-200"
                >
                  <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Media Counter */}
              <div className="absolute bottom-2 right-2 px-2 py-1 rounded-full bg-text/80 text-bg text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {currentMediaIndex + 1} / {project.media.length}
              </div>
            </>
          )}
        </div>
        
        {/* Project Description */}
        <div className="space-y-4 sm:space-y-6">
          <p className="text-base sm:text-lg md:text-xl opacity-90 leading-relaxed">
            {project.description}
          </p>

          <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none text-text/80">
            {project.details?.split('\n').map((paragraph, index) => (
              paragraph.startsWith('-') ? (
                <ul key={index} className="list-disc pl-4 my-2">
                  <li className="text-sm sm:text-base md:text-lg">{paragraph.substring(2)}</li>
                </ul>
              ) : (
                paragraph && <p key={index} className="text-sm sm:text-base md:text-lg my-3 sm:my-4">{paragraph}</p>
              )
            ))}
          </div>
        </div>

        {/* Project Links */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2 sm:pt-4">
          <a 
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-text text-bg text-sm sm:text-base font-medium hover:bg-text/90 transition-colors"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            View on GitHub
          </a>
          <a 
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-text/10 text-text text-sm sm:text-base font-medium hover:bg-text/20 transition-colors"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
            Visit Live Site
          </a>
        </div>
      </div>
    );
  };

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
            className="text-[2.5rem] sm:text-[3.5rem] md:text-[5.5rem] leading-[1.1] tracking-tight font-bold text-bg">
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
          <motion.div
            key={project.title}
            variants={projectVariants}
            className={`relative w-[85vw] sm:w-[65vw] md:w-[45vw] min-w-[280px] sm:min-w-[400px] md:min-w-[600px] flex-shrink-0 mx-2 sm:mx-3 md:mx-4 rounded-xl sm:rounded-2xl overflow-hidden ${project.bgColor} group cursor-pointer`}
            onClick={() => setSelectedProject(project)}
          >
            {/* Project Content */}
            <div className="relative w-full h-full p-4 sm:p-6 md:p-8 flex flex-col">
              {/* Project Image */}
              <div className="w-full h-[50%] sm:h-[55%] md:h-[60%] mb-4 sm:mb-6 md:mb-8 overflow-hidden rounded-lg">
                {project.media[0].type === 'video' ? (
                  <video 
                    src={project.media[0].src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <img 
                    src={project.media[0].src}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700"
                  />
                )}
              </div>

              {/* Project Info */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl md:text-[2.5rem] font-bold mb-2 sm:mb-3 md:mb-4 text-black">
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
                </div>
              </div>

              {/* Explore Arrow */}
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 right-4 sm:right-6 md:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs sm:text-sm flex items-center gap-2">
                  View Details
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Project Details Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => {
          setSelectedProject(null);
          setCurrentMediaIndex(0);
        }}
      >
        {selectedProject && <ProjectDetails project={selectedProject} />}
      </Modal>
    </section>
  )
}

export default Projects