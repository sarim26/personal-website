import { motion } from 'framer-motion'
import { 
  GlobeAltIcon, 
  ShoppingBagIcon, 
  UserCircleIcon, 
  CubeTransparentIcon 
} from '@heroicons/react/24/outline'

const Services = () => {
  const services = [
    {
      icon: <GlobeAltIcon className="h-8 w-8" />,
      title: "Landing Pages",
      description: "High-converting landing pages that capture attention and drive action",
      features: ["Responsive Design", "SEO Optimization", "Fast Loading", "Analytics Integration"]
    },
    {
      icon: <ShoppingBagIcon className="h-8 w-8" />,
      title: "E-commerce Sites",
      description: "Full-featured online stores that provide seamless shopping experiences",
      features: ["Secure Payments", "Inventory Management", "Order Tracking", "Customer Accounts"]
    },
    {
      icon: <UserCircleIcon className="h-8 w-8" />,
      title: "Portfolio Sites",
      description: "Stunning portfolio websites that showcase your work professionally",
      features: ["Custom Design", "Project Galleries", "Contact Forms", "Blog Integration"]
    },
    {
      icon: <CubeTransparentIcon className="h-8 w-8" />,
      title: "Custom Web Apps",
      description: "Tailored web applications that solve your unique business needs",
      features: ["User Authentication", "Database Integration", "API Development", "Real-time Features"]
    }
  ]

  return (
    <section id="services" className="py-20 relative overflow-hidden bg-[#0C1424]">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-[0.03]" viewBox="0 0 100 100">
            <pattern id="dots" width="3" height="3" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.5" fill="currentColor" />
            </pattern>
            <rect width="100" height="100" fill="url(#dots)" />
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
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
            SERVICES.map()
          </motion.p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-orbitron">
            Tech Solutions
          </h2>
          <p className="text-tech-gray-light text-lg max-w-2xl mx-auto font-space">
            I offer a range of web development services to help you establish 
            a strong online presence and achieve your business goals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-[#0E1628]/50 backdrop-blur-sm border border-tech-gray-dark hover:border-tech-blue p-6 sm:p-8 rounded-lg transition-all duration-300"
            >
              <div className="text-tech-blue mb-4">
                {service.icon}
              </div>
              
              <h3 className="text-white text-2xl font-semibold mb-4 font-orbitron group-hover:text-tech-blue transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-tech-gray-light mb-6 font-space">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map(feature => (
                  <li key={feature} className="text-tech-gray-light flex items-center font-space group-hover:text-tech-gray-light/90 transition-colors duration-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-tech-blue mr-2 group-hover:bg-tech-blue/80"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services 