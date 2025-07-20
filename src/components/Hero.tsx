import { motion } from 'framer-motion'
import { CodeBracketIcon } from '@heroicons/react/24/outline'

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-start px-4 xs:px-6 sm:px-8">
      {/* Cool Name */}
      <div className="absolute top-8 sm:top-12 left-0 right-0 px-4 xs:px-6 sm:px-8 z-20">
        <div className="max-w-7xl mx-auto">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="font-orbitron text-2xl sm:text-3xl font-bold bg-gradient-to-r from-tech-blue via-neon-purple to-neon-blue bg-clip-text text-transparent inline-block"
          >
            {"<Name/>"}
          </motion.span>
        </div>
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-hero-gradient opacity-80 animate-gradient"></div>
        
        {/* Animated Lines */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute h-px bg-gradient-to-r from-transparent via-tech-blue/20 to-transparent"
              style={{
                top: `${10 + i * 15}%`,
                left: '-100%',
                width: '200%',
                transform: 'rotate(-45deg)',
                animation: `line-flow ${10 + i * 2}s linear infinite`,
                opacity: 0.1 + (i * 0.01)
              }}
            />
          ))}
        </div>

        {/* Tech Pattern Overlay */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-[0.02]" viewBox="0 0 100 100">
            <pattern id="grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="text-center relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block"
        >
          <CodeBracketIcon className="h-12 w-12 xs:h-14 xs:w-14 sm:h-16 sm:w-16 text-tech-blue animate-float" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 mb-8"
        >
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-mono text-xs xs:text-sm tracking-wider bg-tech-blue/10 text-tech-blue py-1 px-3 rounded-full inline-block"
          >
            FULL STACK DEVELOPER
          </motion.p>
          
          <h1 className="font-orbitron text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="block"
            >
              Crafting Digital
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="block mt-2 bg-gradient-to-r from-tech-blue via-neon-purple to-neon-blue bg-[length:200%_auto] animate-gradient text-transparent bg-clip-text"
            >
              Excellence
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="font-space text-base xs:text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed text-tech-gray-light"
          >
            Building next-gen web experiences with 
            <span className="text-neon-blue"> React</span>,
            <span className="text-neon-purple"> Tailwind</span>, and
            <span className="text-neon-green"> clean architecture</span>.
          </motion.p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-col xs:flex-row gap-4 xs:gap-6 justify-center items-center"
        >
          <a 
            href="https://wa.me/917506060373" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full xs:w-auto inline-block bg-gradient-to-r from-tech-blue to-neon-blue bg-[length:200%_auto] animate-gradient text-tech-dark px-6 sm:px-8 py-3 rounded-lg font-space font-medium hover:shadow-[0_0_20px_rgba(100,255,218,0.4)] transition-all duration-300"
          >
            Initialize Project →
          </a>
          <a 
            href="#projects" 
            className="w-full xs:w-auto inline-block border border-tech-blue text-tech-blue px-6 sm:px-8 py-3 rounded-lg font-space font-medium hover:bg-tech-blue/10 transition-all duration-300"
          >
            View Projects_
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero