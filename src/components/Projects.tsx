import { motion } from 'framer-motion'
import mayalokImage from '../assets/MayalokMacImg.png'
import goFreshImage from '../assets/GofreshMacImg.png'
import calleyImage from '../assets/CalleyMacImg.png'
import calleyDashboardImage from '../assets/CalleyMacImg.png'

const Projects = () => {
  // Clean, modern design without complex refs

  const projects = [
    {
      title: "DCS Decorations",
      description: "Premium event decorations platform transforming celebrations with elegant, innovative design solutions",
      image: mayalokImage,
      link: "https://mayalok.com",
      tech: ["React", "Next.js", "Tailwind", "Typescript"],
      category: "Website for Event Decorations",
      year: "2024"
    },
    {
      title: "Go Fresh",
      description: "A revolutionary personal-care marketplace offering natural, sustainable, and reusable products directly to consumers.",
      image: goFreshImage,
      link: "https://gofresh.world",
      tech: ["React", "Node.js", "Firebase", "Typescript", "Razorpay"],
      category: "Marketplace for Skincare. Haircare. Wellness.",
      year: "2025"
    },
    {
      title: "Calley AI",
      description: "Next-generation AI Cold-Calling platform revolutionizing business automation and customer engagement",
      image: calleyImage,
      link: "https://www.calleyai.com",
      tech: ["Python", "Typescript", "React", "Tailwind"],
      category: "Website for Automated Cold-Calling",
      year: "2024"
    },
    {
      title: "Calley Dashboard",
      description: "Comprehensive analytics Webapp providing deep insights and powerful data visualization tools for individual clients at Calley AI",
      image: calleyDashboardImage,
      link: "https://app.calleyai.com",
      tech: ["React", "Firebase", "Razorpay", "Typescript", "Python", "Node.js"],
      category: "The Automated Cold-Calling Webapp",
      year: "2025"
    }
  ]

  // No complex GSAP animations needed - using clean scroll-triggered animations with Framer Motion

  return (
    <section 
      className="relative w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden"
      id="projects"
      itemScope
      itemType="https://schema.org/CreativeWork"
      aria-label="Portfolio Projects Section"
    >
      {/* Background decoration for visual consistency with FAQ */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-orange-gradient-soft rounded-full opacity-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-gradient-soft rounded-full opacity-10"></div>
      </div>

      {/* MODERN HEADER */}
      <div className="relative py-20 px-8 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(3rem,6vw,6rem)] font-bold font-orbitron leading-[0.9] mb-6 text-white">
              Selected <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">Work</span>
            </h2>
            <p className="text-xl text-white/60 max-w-3xl mx-auto font-space leading-relaxed">
              Crafting digital experiences that drive innovation and deliver exceptional results.
            </p>
          </div>
        </div>
      </div>

      {/* ULTRA RESPONSIVE PROJECTS GRID */}
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20 relative z-10">
        <div className="space-y-16 sm:space-y-20 lg:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: false, margin: "-10%" }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 sm:gap-12 lg:gap-16 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-12 hover:bg-white/[0.07] serge-hover transition-all duration-500`}
            >
              {/* PROJECT IMAGE */}
              <div className="flex-1 relative group">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative overflow-hidden rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-700"
                >
                  <div className="aspect-[4/3] relative">
                    <img 
                      src={project.image}
                      alt={`${project.title} - ${project.description.substring(0, 100)}... | ${project.tech.join(', ')} | Sarim Shaikh Portfolio`}
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                      className="w-full h-full object-cover scale-100 transition-transform duration-500 group-hover:scale-105 will-change-transform"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
                    
                    {/* Hover indicator */}
                    <div className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </a>
              </div>

              {/* PROJECT CONTENT */}
              <div className="flex-1 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="px-3 py-1 bg-orange-gradient-soft text-accent-orange-dark rounded-full font-space font-medium">
                      {project.category}
                    </span>
                    <span className="text-white/60 font-space">{project.year}</span>
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-orbitron text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                <p className="text-base sm:text-lg text-white/70 font-space leading-relaxed max-w-xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map(tech => (
                    <span 
                      key={tech}
                      className="px-4 py-2 bg-white/10 text-white/80 rounded-full text-sm font-space font-medium hover:bg-white/20 transition-colors border border-white/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-orange-gradient text-white rounded-full font-space font-medium hover:shadow-lg hover:shadow-orange/25 transition-all duration-300 group"
                  >
                    <span>View Project</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center px-8">
          <h3 className="text-3xl md:text-4xl font-bold font-orbitron mb-6">
            Ready to start your <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">project</span>?
          </h3>
          <p className="text-xl text-gray-400 mb-8 font-space">
            Let's create something extraordinary together.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-orange-gradient text-white rounded-full font-space font-medium hover:shadow-lg hover:shadow-orange/25 transition-all duration-300"
          >
            Get In Touch
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects