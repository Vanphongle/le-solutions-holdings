'use client';

import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/lib/animations';

const services = [
  {
    id: 'software',
    title: 'Software Development',
    description: 'Custom implementation of complex logic.',
    details: 'We build robust, scalable applications using modern technologies like Next.js, React, and Supabase. From internal tools to customer-facing platforms.',
    features: ['Custom SaaS Applications', 'Business Process Automation', 'API Development', 'Database Design']
  },
  {
    id: 'web',
    title: 'Web Solutions',
    description: 'High-performance digital presence.',
    details: 'Professional websites and web applications that represent your brand. We focus on speed, SEO, and conversion optimization.',
    features: ['E-commerce Platforms', 'Marketing Landing Pages', 'Progressive Web Apps (PWA)', 'CMS Integration']
  },
  {
    id: 'consulting',
    title: 'IT Consulting',
    description: 'Strategic technology guidance.',
    details: 'Expert advice on technology decisions and architecture planning. We help you navigate the complex digital landscape.',
    features: ['Technology Strategy', 'Architecture Review', 'Digital Transformation', 'Tech Stack Selection']
  },
  {
    id: 'investment',
    title: 'Investment',
    description: 'Fueling the next generation.',
    details: 'We invest in promising technology ventures and business opportunities that align with our vision of creating value through innovation.',
    features: ['Tech Startups', 'Digital Platforms', 'Strategic Acquisitions', 'Growth Capital']
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-24"
        >
          <motion.h1 variants={slideUp} className="text-6xl md:text-8xl font-bold tracking-tighter mb-6">
            Services
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl">
            Comprehensive technology solutions designed to scale.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Sticky Navigation */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-32 space-y-4">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="block text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {service.title}
                </a>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="col-span-1 lg:col-span-8 space-y-32">
            {services.map((service) => (
              <motion.section
                key={service.id}
                id={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="scroll-mt-32"
              >
                <motion.h2 variants={slideUp} className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                  {service.title}
                </motion.h2>
                <motion.p variants={slideUp} className="text-2xl text-muted-foreground mb-8">
                  {service.description}
                </motion.p>
                <motion.p variants={fadeIn} className="text-lg leading-relaxed mb-10 max-w-2xl">
                  {service.details}
                </motion.p>

                <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature) => (
                    <motion.div
                      key={feature}
                      variants={slideUp}
                      className="border-l border-primary/20 pl-4 py-2"
                    >
                      <span className="font-medium">{feature}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
