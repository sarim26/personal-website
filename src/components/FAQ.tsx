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
    <div id="faq" className="min-h-screen w-full bg-black relative flex items-center justify-center py-12 sm:py-16 md:py-20">
      <div className="max-w-[90rem] mx-auto px-4 xs:px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold text-white/90 mb-3 sm:mb-4">
            Frequently asked <span className="bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">questions</span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg mb-8 sm:mb-12">
            Everything you need to know about our services and process.
          </p>

          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="border-b border-white/10 pb-4 sm:pb-6"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-start sm:items-center group"
                >
                  <span className="text-lg sm:text-xl font-medium text-white/80 text-left group-hover:text-white transition-colors pr-4">
                    {faq.question}
                  </span>
                  <span className={`ml-2 sm:ml-4 flex-shrink-0 mt-1 sm:mt-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openIndex === index && (
                  <div className="mt-3 sm:mt-4 text-white/60 text-base sm:text-lg">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 sm:mt-12 text-center">
            <h3 className="text-xl sm:text-2xl font-bold text-white/90 mb-3 sm:mb-4">
              Still have questions?
            </h3>
            <p className="text-white/60 text-base sm:text-lg mb-6 sm:mb-8">
              Can't find the answer you're looking for? Feel free to reach out.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-black px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium hover:bg-white/90 transition-all font-space relative overflow-hidden group text-sm sm:text-base"
            >
              <span className="relative z-10 bg-gradient-to-r from-accent-orange-dark to-accent-orange-light bg-clip-text text-transparent">Ready to start?</span>
              <div className="absolute inset-0 bg-black/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ; 