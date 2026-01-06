'use client';

import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/lib/animations';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mb-32"
        >
          <motion.h1 variants={slideUp} className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
            Selected Work
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-2xl">
            A collection of digital products and strategic investments.
          </motion.p>
        </motion.div>

        {/* Featured Case Study */}
        <section className="mb-40">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          >
            <div className="space-y-8 order-2 lg:order-1">
              <motion.div variants={fadeIn} className="inline-block border border-border rounded-full px-4 py-1.5 text-sm font-medium">
                SaaS Platform
              </motion.div>

              <motion.h2 variants={slideUp} className="text-5xl font-bold tracking-tighter">
                ABTurns
              </motion.h2>

              <motion.p variants={slideUp} className="text-xl text-muted-foreground leading-relaxed">
                A comprehensive multi-tenant platform revolutionizing nail salon operations.
                It manages technician turns, customer queues, and business analytics in real-time.
              </motion.p>

              <motion.div variants={slideUp} className="grid grid-cols-2 gap-8 py-8">
                <div>
                  <h3 className="text-3xl font-bold mb-1 bg-clip-text text-transparent bg-[image:var(--luxury-gradient)]">5,600+</h3>
                  <p className="text-sm text-muted-foreground">Turns Tracked</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-1 bg-clip-text text-transparent bg-[image:var(--luxury-gradient)]">19</h3>
                  <p className="text-sm text-muted-foreground">Locations</p>
                </div>
              </motion.div>

              <motion.div variants={slideUp} className="flex gap-2 flex-wrap text-sm text-muted-foreground">
                <span className="bg-secondary px-3 py-1 rounded-md">Next.js</span>
                <span className="bg-secondary px-3 py-1 rounded-md">Supabase</span>
                <span className="bg-secondary px-3 py-1 rounded-md">Real-time</span>
              </motion.div>
            </div>

            <motion.div
              variants={fadeIn}
              className="order-1 lg:order-2 relative group"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                <Image
                  src="/abturns_saas_dashboard_light_simple_1767678759502.png"
                  alt="ABTurns Simple Dashboard"
                  width={1024}
                  height={1024}
                  className="w-full h-auto"
                />
              </div>
              {/* Glow */}
              <div className="absolute inset-0 bg-[image:var(--luxury-gradient)] blur-3xl opacity-10 -z-10 transform scale-90 group-hover:scale-100 transition-transform duration-700" />
            </motion.div>
          </motion.div>
        </section>

        {/* Other Projects List */}
        <section>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-2xl font-bold mb-12 border-b border-border pb-4"
          >
            In Development
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="bg-secondary rounded-3xl mb-6 relative overflow-hidden aspect-[16/9] flex items-center justify-center">
                <div className="absolute inset-0 bg-background/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-black px-6 py-3 rounded-full font-bold">In Progress</span>
                </div>
                <Image
                  src="/nail_salon_elegant_website_mockup_1767678477115.png"
                  alt="Luminous Nail Spa Website"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h4 className="font-bold text-2xl mb-2">Luminous Nail Spa</h4>
              <p className="text-muted-foreground">High-end brand identity and digital booking platform for a luxury salon chain.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="bg-secondary rounded-3xl mb-6 aspect-[16/9] relative flex flex-col items-center justify-center overflow-hidden hover:bg-secondary/80 transition-colors">
                <div className="absolute inset-0 bg-background/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-black px-6 py-3 rounded-full font-bold">Private Beta</span>
                </div>
                <Image
                  src="/real_estate_intelligence_dashboard_1767678463927.png"
                  alt="Real Estate Intelligence Dashboard"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h4 className="font-bold text-2xl mb-2">Real Estate Intelligence</h4>
              <p className="text-muted-foreground">AI-powered market analysis dashboard for high-value property investments.</p>
            </motion.div>
          </div>
        </section>

      </div>
    </div>
  );
}
