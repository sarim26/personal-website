import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [navTextColor, setNavTextColor] = useState<'black' | 'white'>('black');

  useEffect(() => {
    const handleScroll = () => {
      // Handle scroll transparency
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is currently in view
      const sections = ['hero', 'about', 'projects', 'testimonials', 'faq', 'contact'];
      let currentSection = sections[0];
      let maxVisibility = 0;

      sections.forEach(sectionId => {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          const visibility = Math.min(Math.max(0, rect.bottom), window.innerHeight) - 
                           Math.max(0, rect.top);
          if (visibility > maxVisibility) {
            maxVisibility = visibility;
            currentSection = sectionId;
          }
        }
      });

      setActiveSection(currentSection);

      // Set text color based on current section
      if (currentSection === 'hero') {
        setNavTextColor('black');
      } else if (currentSection === 'about') {
        // Only brand name is black, rest is white
        setNavTextColor('white');
      } else if (currentSection === 'projects') {
        setNavTextColor('white');
      } else if (currentSection === 'testimonials') {
        // Check which testimonial panel is visible
        const testimonialElements = document.querySelectorAll('.panel');
        testimonialElements.forEach((element, index) => {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setNavTextColor(element.classList.contains('bg-white') ? 'black' : 'white');
          }
        });
      } else if (currentSection === 'faq') {
        setNavTextColor('white');
      } else if (currentSection === 'contact') {
        setNavTextColor('black');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = sectionId === 'about' ? -850 : 0;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  const getBrandTextColor = () => {
    if (activeSection === 'about') return 'text-black hover:text-black/80';
    return navTextColor === 'black' ? 'text-black hover:text-black/80' : 'text-white hover:text-white/80';
  };

  const getNavItemColor = (itemId: string) => {
    const isActive = activeSection === itemId;
    const baseColor = navTextColor === 'black' ? 'text-black' : 'text-white';
    const inactiveColor = navTextColor === 'black' ? 'text-black/60' : 'text-white/60';
    const hoverColor = navTextColor === 'black' ? 'hover:text-black' : 'hover:text-white';
    
    if (activeSection === 'about' && itemId !== 'about') {
      return `text-white/60 hover:text-white`;
    }
    
    return isActive ? baseColor : `${inactiveColor} ${hoverColor}`;
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/10 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <button 
            onClick={() => scrollToSection('hero')} 
            className={`text-2xl font-bold transition-colors font-orbitron ${getBrandTextColor()}`}
          >
            Sarim Shaikh
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { id: 'about', label: 'About' },
              { id: 'projects', label: 'Work' },
              { id: 'testimonials', label: 'Testimonials' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Contact' }
            ].map(({ id, label }) => (
              <button 
                key={id}
                onClick={() => scrollToSection(id)}
                className={`transition-colors font-space ${getNavItemColor(id)}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className={`md:hidden ${navTextColor === 'black' ? 'text-black' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 