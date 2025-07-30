import { useState, useEffect } from 'react';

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
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/20 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Enhanced Brand */}
            <button 
              onClick={() => scrollToSection('hero')} 
              className={`text-xl sm:text-2xl font-bold transition-all duration-300 font-orbitron ${getBrandTextColor()} hover:scale-105`}
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-gradient rounded-full animate-pulse"></span>
                Sarim Shaikh
              </span>
            </button>

            {/* Navigation Links - Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map(({ id, label }) => (
                <button 
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`font-space text-sm sm:text-base relative px-3 py-2 rounded-lg group ${
                    navTextColor === 'black'
                      ? 'text-black hover:text-black/80'
                      : 'text-white hover:text-white/80'
                  }`}
                  style={{
                    transition: 'all 0.3s ease-in-out'
                  }}
                >
                  {/* Background layer with transition */}
                  <div 
                    className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${
                      activeSection === id 
                        ? 'opacity-100' 
                        : 'opacity-0 group-hover:opacity-20'
                    }`}
                    style={{
                      background: 'linear-gradient(to right, var(--accent-orange-dark), var(--accent-orange-light))',
                    }}
                  ></div>
                  
                  {/* Border layer */}
                  <div 
                    className={`absolute inset-0 rounded-lg border transition-opacity duration-300 ${
                      activeSection === id 
                        ? 'opacity-30 border-accent-orange-dark' 
                        : 'opacity-0 border-current group-hover:opacity-10'
                    }`}
                  ></div>

                  {/* Text layer */}
                  <span className={`relative z-10 ${
                    activeSection === id 
                      ? 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-bold' 
                      : ''
                  }`}>
                    {label}
                  </span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 ${navTextColor === 'black' ? 'text-black' : 'text-white'}`}
              aria-label="Toggle mobile menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/95 z-40 transition-all duration-300 md:hidden ${
          isMobileMenuOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center min-h-screen space-y-8">
          {navigationItems.map(({ id, label }) => (
                          <button 
                key={id}
                onClick={() => scrollToSection(id)}
                className={`text-2xl font-space transition-colors ${
                  activeSection === id 
                    ? 'bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent font-bold' 
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {label}
              </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar; 