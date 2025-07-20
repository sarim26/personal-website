import { motion } from 'framer-motion'
import mayalokImage from '../assets/mayalok.png'
import goFreshImage from '../assets/GoFresh.png'
import calleyImage from '../assets/calley.png'
import calleyDashboardImage from '../assets/CalleyDashboard.png'

const Projects = () => {
  const projects = [
    {
      title: "DCS Decorations",
      description: "A modern e-commerce platform with seamless user experience",
      image: mayalokImage,
      link: "https://mayalok.com",
      tech: ["React", "Node.js", "MongoDB"]
    },
    {
      title: "Go Fresh",
      description: "Fresh produce delivery platform with real-time tracking",
      image: goFreshImage,
      link: "https://gofresh.world",
      tech: ["React", "Express", "PostgreSQL"]
    },
    {
      title: "Calley AI",
      description: "AI-powered scheduling and automation platform",
      image: calleyImage,
      link: "https://calleyai.tech",
      tech: ["React", "Python", "TensorFlow"]
    },
    {
      title: "Calley AI Webapp",
      description: "Advanced analytics and management dashboard",
      image: calleyDashboardImage,
      link: "https://app.calleyai.tech",
      tech: ["React", "GraphQL", "AWS"]
    }
  ]

  return (
    <section id="projects" className="py-20 bg-[#0B1221]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-mono text-tech-blue text-sm tracking-wider mb-4 bg-tech-blue/10 py-1 px-3 rounded-full inline-block"
          >
            PROJECTS.showcase()
          </motion.p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-orbitron">
            Featured Projects
          </h2>
          <p className="text-tech-gray-light text-lg max-w-2xl mx-auto font-space">
            Here are some of the projects I've worked on. Each one is crafted with 
            attention to detail and focus on user experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-[#0D1526]/50 backdrop-blur-sm border border-tech-gray-dark hover:border-tech-blue rounded-lg overflow-hidden transition-all duration-300"
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500 brightness-100group-hover:brightness-95 group-hover:contrast-95"
                  loading="lazy"
                />
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>

              <div className="p-6 relative">
                <h3 className="text-white text-xl font-semibold mb-2 font-orbitron group-hover:text-tech-blue transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-tech-gray-light mb-4 font-space">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span 
                      key={tech}
                      className="text-sm font-mono text-tech-blue bg-tech-blue/10 px-3 py-1 rounded-full group-hover:bg-tech-blue/20 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0 translate-x-4 transition-all duration-300">
                  <span className="text-tech-blue font-mono text-sm">
                    View_
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects 