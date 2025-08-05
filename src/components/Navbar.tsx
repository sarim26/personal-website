import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [navTextColor, setNavTextColor] = useState<'black' | 'white'>('black');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    let lastActiveSection = '';

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // Handle scroll transparency
          setIsScrolled(window.scrollY > 0);

          // Check which section is currently in view with better logic
          const sections = ['hero', 'about', 'projects', 'testimonials', 'faq', 'contact'];
          let currentSection = sections[0];
          let bestScore = -1;

          sections.forEach(sectionId => {
            const element = document.getElementById(sectionId);
            if (element) {
              const rect = element.getBoundingClientRect();
              const centerY = window.innerHeight / 2;
              
              // Calculate how close the section center is to viewport center
              const sectionCenter = rect.top + rect.height / 2;
              const distance = Math.abs(sectionCenter - centerY);
              
              // Also check if section is actually visible
              const visibility = Math.min(Math.max(0, rect.bottom), window.innerHeight) - 
                               Math.max(0, rect.top);
              
              // Prefer sections that are both visible and close to center
              const score = visibility > 50 ? (window.innerHeight - distance) : 0;
              
              if (score > bestScore) {
                bestScore = score;
                currentSection = sectionId;
              }
            }
          });

          // Only update if there's actually a change to prevent flickering
          if (currentSection !== lastActiveSection) {
            setActiveSection(currentSection);
            lastActiveSection = currentSection;

            // Set text color based on current section - simplified logic
            const darkSections = ['about', 'projects', 'faq'];
            const newTextColor: 'black' | 'white' = darkSections.includes(currentSection) ? 'white' : 'black';
            
            // Set text color based on current section
            if (currentSection === 'testimonials') {
              // Special handling for testimonials - check which panel is visible
              const testimonialElements = document.querySelectorAll('.panel');
              let testimonialTextColor: 'black' | 'white' = 'white';
              testimonialElements.forEach((element) => {
                const rect = element.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                  testimonialTextColor = element.classList.contains('bg-white') ? 'black' : 'white';
                }
              });
              setNavTextColor(testimonialTextColor);
            } else {
              setNavTextColor(newTextColor);
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Small offset to account for fixed navbar height
      const offset = 0; // Consistent offset for all sections
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false); // Close mobile menu after clicking
    }
  };

  const getBrandTextColor = () => {
    if (activeSection === 'hero') return 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-bold';
    if (activeSection === 'about') return 'text-black hover:text-black/80';
    return navTextColor === 'black' ? 'text-black hover:text-black/80' : 'text-white hover:text-white/80';
  };



  const navigationItems = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <>
      <motion.nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/20 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Enhanced Brand with Serge-style animations */}
            <motion.button 
              onClick={() => scrollToSection('hero')} 
              className={`text-xl sm:text-2xl font-bold transition-all duration-300 font-orbitron ${getBrandTextColor()}`}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <motion.span 
                  className="w-2 h-2 bg-orange-gradient rounded-full"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                />
                Sarim Shaikh
              </span>
            </motion.button>

            {/* Navigation Links - Desktop with Serge-style animations */}
            <motion.div 
              className="hidden md:flex items-center space-x-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {navigationItems.map(({ id, label }, index) => (
                <motion.button 
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`font-space text-sm sm:text-base relative px-3 py-2 rounded-lg group ${
                    navTextColor === 'black'
                      ? 'text-black hover:text-black/80'
                      : 'text-white hover:text-white/80'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.3 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Background layer with transition */}
                  <motion.div 
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: 'linear-gradient(to right, var(--accent-orange-dark), var(--accent-orange-light))',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: activeSection === id ? 1 : 0
                    }}
                    whileHover={{ opacity: activeSection === id ? 1 : 0.2 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                  
                  {/* Border layer */}
                  <motion.div 
                    className={`absolute inset-0 rounded-lg border ${
                      activeSection === id 
                        ? 'border-accent-orange-dark' 
                        : 'border-current'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: activeSection === id ? 0.3 : 0
                    }}
                    whileHover={{ opacity: activeSection === id ? 0.3 : 0.1 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />

                  {/* Text layer */}
                  <span className={`relative z-10 transition-all duration-300 ${
                    activeSection === id 
                      ? 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-bold' 
                      : ''
                  }`}>
                    {label}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Mobile Menu Button with Serge-style animations */}
            <motion.button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 ${navTextColor === 'black' ? 'text-black' : 'text-white'}`}
              aria-label="Toggle mobile menu"
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }}
              whileTap={{ scale: 0.9 }}
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span 
                  className="w-full h-0.5 bg-current origin-center"
                  animate={{
                    rotate: isMobileMenuOpen ? 45 : 0,
                    y: isMobileMenuOpen ? 8 : 0
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span 
                  className="w-full h-0.5 bg-current"
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.span 
                  className="w-full h-0.5 bg-current origin-center"
                  animate={{
                    rotate: isMobileMenuOpen ? -45 : 0,
                    y: isMobileMenuOpen ? -8 : 0
                  }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay with Serge-style animations */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="fixed inset-0 bg-black/95 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              className="flex flex-col items-center justify-center min-h-screen space-y-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1] 
              }}
            >
              {navigationItems.map(({ id, label }, index) => (
                <motion.button 
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-2xl font-space transition-colors ${
                    activeSection === id 
                      ? 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-bold' 
                      : 'text-white/60 hover:text-white'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.2 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1] 
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    y: -4,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar; 