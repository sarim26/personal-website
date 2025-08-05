import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Serge Studios-style animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const headerVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const faqs = [
    {
      question: "Why Work with you?",
      answer: "I combine creative excellence with technical expertise to deliver unique, impactful digital solutions that help your business stand out."
    },
    {
      question: "What happens after I book your services?",
      answer: "After booking, we'll schedule an initial consultation to discuss your project in detail, establish goals, timeline, and create a tailored project roadmap."
    },
    
    {
      question: "Do you offer product design services at a flat fee?",
      answer: "Yes, I offer flat-fee packages for specific product design projects, with clear deliverables and timelines defined upfront."
    },
    
    
    {
      question: "Do you have projects for our industry in your portfolio?",
      answer: "I have experience across various industries. Let's discuss your specific sector and how my expertise can benefit your project."
    }
  ];

  return (
    <motion.div 
      id="faq" 
      className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-black relative flex items-center justify-center py-12 sm:py-16 md:py-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Simplified background decoration for performance */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-orange-gradient-soft rounded-full opacity-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-gradient-soft rounded-full opacity-10"></div>
      </div>
      
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Enhanced header with smooth animations */}
          <motion.div 
            className="text-center mb-16"
            variants={headerVariants}
          >
            <motion.h2 
              className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-white mb-6 font-orbitron"
              variants={headerVariants}
            >
              Frequently asked <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">questions</span>
            </motion.h2>
            <motion.p 
              className="text-white/60 text-xl max-w-2xl mx-auto font-space"
              variants={headerVariants}
            >
              Everything you need to know about working with me and my development process.
            </motion.p>
          </motion.div>

          {/* ULTRA RESPONSIVE FAQ Items with Serge-style animations */}
          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 sm:p-6 hover:bg-white/[0.07] serge-hover transition-all duration-500"
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                }}
              >
                <motion.button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-start group"
                  whileHover={{
                    scale: 1.01,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="text-lg sm:text-xl font-semibold text-white text-left group-hover:text-accent-orange-light transition-colors pr-4 font-space">
                    {faq.question}
                  </span>
                  <motion.span 
                    className={`ml-4 flex-shrink-0 ${openIndex === index ? 'text-accent-orange-light' : 'text-white/60'}`}
                    animate={{ 
                      rotate: openIndex === index ? 180 : 0,
                      scale: openIndex === index ? 1.1 : 1
                    }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.span>
                </motion.button>
                
                <AnimatePresence mode="wait">
                  {openIndex === index && (
                    <motion.div 
                      className="mt-4 pt-4 border-t border-white/10"
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ 
                        opacity: 1, 
                        height: "auto", 
                        y: 0,
                        transition: {
                          duration: 0.5,
                          ease: [0.16, 1, 0.3, 1],
                          height: { duration: 0.4 },
                          opacity: { duration: 0.3, delay: 0.1 }
                        }
                      }}
                      exit={{ 
                        opacity: 0, 
                        height: 0, 
                        y: -10,
                        transition: {
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1]
                        }
                      }}
                    >
                      <p className="text-white/70 text-lg leading-relaxed font-space">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Enhanced CTA Section with Serge-style animations */}
          <motion.div 
            className="mt-16 text-center"
            variants={itemVariants}
          >
            <motion.div 
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-large serge-hover"
              whileHover={{
                y: -4,
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-orbitron">
                Still have questions?
              </h3>
              <p className="text-white/60 text-lg mb-8 font-space max-w-md mx-auto">
                Can't find the answer you're looking for? Let's discuss your project directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group bg-orange-gradient text-white px-8 py-4 rounded-xl font-semibold hover:shadow-orange transition-all font-space relative overflow-hidden"
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get in Touch
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
                <motion.a
                  href="https://wa.me/917506060373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 bg-transparent border-2 border-accent-orange-dark text-accent-orange-dark rounded-xl font-semibold hover:bg-orange-gradient hover:text-white hover:border-transparent transition-all duration-300 font-space"
                  whileHover={{
                    scale: 1.02,
                    y: -2,
                    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Quick Chat
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default FAQ; 