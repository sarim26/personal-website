import { motion } from 'framer-motion'
import { CodeBracketIcon, CommandLineIcon, ServerIcon } from '@heroicons/react/24/outline'

const About = () => {
  const skills = [
    {
      icon: <CodeBracketIcon className="h-6 w-6" />,
      title: "Frontend Development",
      description: "Expert in React, TypeScript, and Tailwind CSS for building beautiful, responsive interfaces",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Next.js"]
    },
    {
      icon: <ServerIcon className="h-6 w-6" />,
      title: "Backend Architecture",
      description: "Clean, scalable backend solutions with modern technologies and best practices",
      techStack: ["Node.js", "Python", "Azure"]
    },
    {
      icon: <CommandLineIcon className="h-6 w-6" />,
      title: "Full Stack Integration",
      description: "Seamless integration of frontend and backend for complete web solutions",
      techStack: ["Docker", "Firebase", "OpenAI", "CI/CD"]
    }
  ]

  return (
    <div id="about" className="w-full">
      <div className="max-w-7xl mx-auto py-16 md:py-20 px-4 xs:px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="font-mono text-tech-blue text-sm tracking-wider mb-4 bg-tech-blue/10 py-1 px-3 rounded-full inline-block"
          >
            ABOUT.execute()
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="font-orbitron text-2xl xs:text-3xl md:text-4xl font-bold text-white mb-6"
          >
            The Developer Behind the Code
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="font-space text-base xs:text-lg text-tech-gray-light max-w-3xl mx-auto"
          >
            I'm a passionate full-stack developer with a keen eye for design and a 
            commitment to creating exceptional web experiences. With expertise in 
            modern web technologies, I help businesses establish a strong online presence.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-[#0C1220]/50 backdrop-blur-sm border border-tech-gray-dark hover:border-tech-blue p-6 sm:p-8 rounded-lg transition-all duration-300"
            >
              <div className="text-tech-blue mb-4">
                {skill.icon}
              </div>

              <div className="relative z-10">
                <h3 className="font-orbitron text-lg xs:text-xl text-white font-semibold mb-3 group-hover:text-tech-blue transition-colors duration-300">
                  {skill.title}
                </h3>
                <p className="font-space text-sm xs:text-base text-tech-gray-light mb-4">
                  {skill.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {skill.techStack.map(tech => (
                    <span 
                      key={tech}
                      className="text-xs font-mono text-tech-blue bg-tech-blue/10 px-2 py-1 rounded group-hover:bg-tech-blue/20 transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About