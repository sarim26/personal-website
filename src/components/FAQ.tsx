import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Why choose Sarim?",
      answer: "I combine creative excellence with technical expertise to deliver unique, impactful digital solutions that help your business stand out."
    },
    {
      question: "What happens after I book your services?",
      answer: "After booking, we'll schedule an initial consultation to discuss your project in detail, establish goals, timeline, and create a tailored project roadmap."
    },
    {
      question: "How does your product design subscription work?",
      answer: "Our design subscription offers flexible, ongoing design support with dedicated resources, regular updates, and unlimited revisions to ensure your product evolves with your needs."
    },
    {
      question: "Do you offer product design services at a flat fee?",
      answer: "Yes, I offer flat-fee packages for specific product design projects, with clear deliverables and timelines defined upfront."
    },
    {
      question: "What's your hourly rate?",
      answer: "My hourly rates vary based on project complexity and requirements. Contact me for a customized quote tailored to your needs."
    },
    {
      question: "Do you offer marketing design services?",
      answer: "Yes, I provide comprehensive marketing design services including branding, social media assets, and marketing collateral."
    },
    {
      question: "Do you have projects for our industry in your portfolio?",
      answer: "I have experience across various industries. Let's discuss your specific sector and how my expertise can benefit your project."
    }
  ];

  return (
    <div id="faq" className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-black relative flex items-center justify-center py-12 sm:py-16 md:py-20">
      {/* Simplified background decoration for performance */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-orange-gradient-soft rounded-full opacity-10"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-gradient-soft rounded-full opacity-10"></div>
      </div>
      
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Enhanced header */}
          <div className="text-center mb-16">
            <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-white mb-6 font-orbitron">
              Frequently asked <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">questions</span>
            </h2>
            <p className="text-white/60 text-xl max-w-2xl mx-auto font-space">
              Everything you need to know about working with me and my development process.
            </p>
          </div>

          {/* ULTRA RESPONSIVE FAQ Items */}
          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 sm:p-6 hover:bg-white/[0.07] transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-start group"
                >
                  <span className="text-lg sm:text-xl font-semibold text-white text-left group-hover:text-accent-orange-light transition-colors pr-4 font-space">
                    {faq.question}
                  </span>
                  <span className={`ml-4 flex-shrink-0 transition-all duration-300 ${openIndex === index ? 'rotate-180 text-accent-orange-light' : 'text-white/60'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openIndex === index && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-white/70 text-lg leading-relaxed font-space">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Enhanced CTA Section - FIXED WHITE PATCH */}
          <div className="mt-16 text-center">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-large">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 font-orbitron">
                Still have questions?
              </h3>
              <p className="text-white/60 text-lg mb-8 font-space max-w-md mx-auto">
                Can't find the answer you're looking for? Let's discuss your project directly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group bg-orange-gradient text-white px-8 py-4 rounded-xl font-semibold hover:shadow-orange transition-all font-space relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get in Touch
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button>
                <a
                  href="https://wa.me/917506060373"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-8 py-4 bg-transparent border-2 border-accent-orange-dark text-accent-orange-dark rounded-xl font-semibold hover:bg-orange-gradient hover:text-white hover:border-transparent transition-all duration-300 font-space"
                >
                  Quick Chat
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ; 