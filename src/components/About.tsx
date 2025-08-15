import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from './Modal'
import PersonalPicture from '../assets/PersonalPicture.png'

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // SERGE STUDIOS-STYLE Animation variants - Ultra smooth performance
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.08,
        ease: [0.16, 1, 0.3, 1] // Serge's signature easing
      }
    }
  }

  const slideInVariants = {
    hidden: { x: -20, opacity: 0 }, // Minimal movement like Serge
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Serge's cubic-bezier
      }
    }
  }

  const backgroundVariants = {
    hidden: { width: "0%", opacity: 0 },
    visible: {
      width: "100%",
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Serge's smooth sweep
      }
    }
  }

  const textLineVariants = {
    hidden: { y: 8, opacity: 0 }, // Subtle movement
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] // Consistent Serge easing
      }
    }
  }

  return (
    <>
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }} /* REPEATS EVERY TIME! */
        variants={containerVariants}
        className="relative w-full h-screen overflow-hidden bg-white" /* NO PURPLE - Pure white! */
        id="about"
        itemScope
        itemType="https://schema.org/Person"
        aria-label="About Sarim Shaikh Section"
      >
      <div className="relative w-full h-full">
        {/* Background Gradient - WHITE TO ORANGE (No purple!) */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            variants={backgroundVariants}
            className="absolute top-0 right-0 h-full bg-gradient-to-br from-white via-orange-50 via-orange-100 to-orange-200"
            style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}
          />
        </div>

        {/* Content Container */}
        <div className="relative w-full h-full flex items-center">
          {/* Text Content */}
          <div className="w-full max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
              {/* Text Content */}
              <motion.div 
                variants={slideInVariants}
                className="flex-1 max-w-[65rem] lg:max-w-none"
              >
                <h2 className="relative font-orbitron text-[clamp(2rem,5vw,5rem)] leading-[1.1] font-bold">
                  <motion.div variants={textLineVariants} className="mb-4 relative">
                    <span className="text-text">Creating </span>
                    <span className="about-text-gradient">beautiful</span>
                  </motion.div>
                  <motion.div variants={textLineVariants} className="mb-4 relative">
                    <span className="text-text">experiences that delight</span>
                  </motion.div>
                  <motion.div variants={textLineVariants} className="mb-4">
                    <span className="text-text">and </span>
                    <span className="about-text-gradient"> engage users</span>
                  </motion.div>
                </h2>
              </motion.div>

              {/* Personal Picture */}
              <motion.div
                variants={{
                  hidden: { scale: 0.8, opacity: 0, rotate: -10 },
                  visible: {
                    scale: 1,
                    opacity: 1,
                    rotate: 0,
                    transition: {
                      duration: 1,
                      ease: [0.16, 1, 0.3, 1],
                      delay: 0.3
                    }
                  }
                }}
                className="flex-shrink-0"
              >
                <div className="relative">
                  {/* Glowing background effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent-orange-dark to-accent-orange-light rounded-full blur-xl opacity-30"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Main image container */}
                  <motion.div
                    className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-white shadow-2xl"
                    whileHover={{
                      scale: 1.05,
                      rotate: 5,
                      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                    }}
                  >
                    <motion.img
                      src={PersonalPicture}
                      alt="Mohammed Sarim Shaikh"
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </motion.div>

                  {/* Floating elements around the image */}
                  <motion.div
                    className="absolute -top-2 -right-2 w-6 h-6 bg-accent-orange-light rounded-full"
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div
                    className="absolute -bottom-2 -left-2 w-4 h-4 bg-accent-orange-dark rounded-full"
                    animate={{
                      y: [0, 8, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  />
                </div>
              </motion.div>
            </div>

            {/* Know More Button - Floating Animation */}
            <motion.button
              variants={{
                hidden: { y: 20, opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.4, // Much faster button
                    ease: "easeOut",
                    delay: 0.2 // Less delay
                  }
                }
              }}
              whileHover={{ 
                scale: 1.02, // Subtle like Serge
                y: -4, // Gentle lift
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsModalOpen(true)}
              className="about-button absolute bottom-16 left-8 xs:left-12 sm:left-16 px-6 py-3 bg-gradient-to-r from-accent-orange-dark to-accent-orange-light text-white rounded-full font-space text-lg hover:from-accent-orange-light hover:to-accent-orange-dark shadow-lg serge-hover transition-all duration-500"
            >
              Know more about me
            </motion.button>
          </div>
        </div>
      </div>
    </motion.section>

    {/* Modal - Outside the main section */}
    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <h3 className="font-orbitron text-xl font-bold text-text sticky top-0 bg-bg py-2">About Me</h3>
          
          {/* Main Bio */}
          <div className="space-y-3">
            <p className="font-space text-base text-text/80 leading-relaxed">
            Mohammed Sarim Shaikh - I'm a passionate web developer from India with a global perspective, currently building and shipping innovative projects. As a full-stack developer specializing in React, Next.js, Python, and AI integration, I help businesses transform their digital presence. My journey in tech started from curiosity and a love for making ideas real—whether it's crafting fast, clean web applications or designing AI-powered tools that revolutionize business processes.</p>
            <p className="font-space text-base text-text/80 leading-relaxed">
            Beyond web development, I enjoy exploring cybersecurity, playing guitar, and leading projects like Calley AI, where I've architected both frontend and backend solutions. Based in India and serving clients globally, I believe that clean code, intuitive design, and practical AI integration can transform simple ideas into powerful digital solutions that drive business growth and user engagement.</p>
          </div>

          {/* Interests & Skills */}
          <div className="mt-6">
            <h4 className="font-orbitron text-lg font-semibold text-accent-orange mb-3">What I Love</h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <h5 className="font-space font-medium text-accent-orange mb-2">Interests</h5>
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
                <h5 className="font-space font-medium text-accent-orange mb-2">Tech Stack</h5>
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
            <h4 className="font-orbitron text-lg font-semibold text-accent-orange mb-3">Connect With Me</h4>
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
    </>
  )
}

export default About