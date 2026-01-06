'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/lib/animations';
import { ArrowRight, Code, DollarSign, Layers, Terminal } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col justify-center pt-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-5xl"
          >
            <motion.div variants={slideUp} className="mb-6 flex items-center gap-2">
              <span className="h-px w-8 bg-[image:var(--luxury-gradient)]"></span>
              <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Est. 2024</span>
            </motion.div>

            <motion.h1
              variants={slideUp}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-primary leading-[0.9] mb-8"
            >
              Building <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-[image:var(--luxury-gradient)]">
                Digital Future
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-12"
            >
              We craft high-performance software and meaningful investments.
              Bridging the gap between technical complexity and business value.
            </motion.p>

            <motion.div variants={slideUp} className="flex flex-wrap gap-4">
              <Link
                href="/portfolio"
                className="relative overflow-hidden group bg-[image:var(--luxury-gradient)] text-white px-8 py-4 rounded-full text-lg font-medium hover:opacity-90 transition-all shadow-[var(--luxury-glow)] hover:shadow-lg"
              >
                <span className="relative z-10">View our work</span>
              </Link>
              <Link
                href="/contact"
                className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-lg font-medium hover:bg-secondary/80 transition-colors"
              >
                Get in touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Abstract Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 -z-10 w-[800px] h-[800px] opacity-60 pointer-events-none"
        >
          <Image
            src="/abstract_glass_hero_shape_1767678130939.png"
            alt="Abstract glass shapes"
            width={1024}
            height={1024}
            className="w-full h-full object-contain"
            priority
          />
        </motion.div>
      </section>

      {/* Services Section - Bento Grid Style */}
      <section className="py-32 bg-secondary/30 relative overflow-hidden">
        {/* Decorative Glow */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Title Block */}
            <motion.div variants={slideUp} className="md:col-span-1 p-8 rounded-3xl bg-background border border-border shadow-sm group">
              <h2 className="text-4xl font-bold tracking-tighter mb-4">Our Expertise</h2>
              <p className="text-muted-foreground">
                We simplify the complex. Our multidimensional approach covers every aspect of modern digital business.
              </p>
              <div className="mt-8 flex justify-end">
                <ArrowRight className="text-muted-foreground group-hover:text-primary transition-colors" size={24} />
              </div>
            </motion.div>

            {/* Service 1 */}
            <motion.div variants={slideUp} className="p-8 rounded-3xl bg-background border border-border shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-blue-500/10 to-transparent">
                <Terminal size={24} className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Software Dev</h3>
              <p className="text-muted-foreground">High-performance custom software tailored to your operational needs.</p>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={slideUp} className="p-8 rounded-3xl bg-background border border-border shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-purple-500/10 to-transparent">
                <Layers size={24} className="text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Web Solutions</h3>
              <p className="text-muted-foreground">Scalable web platforms built with Next.js for maximum speed and SEO.</p>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={slideUp} className="p-8 rounded-3xl bg-background border border-border shadow-sm hover:shadow-lg transition-all group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-pink-500/10 to-transparent">
                <Code size={24} className="text-pink-600 dark:text-pink-400 group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Consulting</h3>
              <p className="text-muted-foreground">Strategic architecture planning and digital transformation guidance.</p>
            </motion.div>

            {/* Service 4 */}
            <motion.div variants={slideUp} className="md:col-span-2 p-8 rounded-3xl bg-background border border-border shadow-sm hover:shadow-lg transition-all relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-amber-500/10 to-transparent">
                  <DollarSign size={24} className="text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Strategic Investment</h3>
                <p className="text-muted-foreground max-w-md">We don&apos;t just build technology; we invest in the future. Partnering with promising ventures to create lasting value.</p>
              </div>
              <div className="absolute right-0 bottom-0 w-64 h-64 bg-[image:var(--luxury-gradient)] opacity-5 rounded-tl-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Project - ABTurns */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-block bg-secondary rounded-full px-4 py-1.5 text-sm font-medium mb-6 text-primary">
                Featured Case Study
              </motion.div>
              <motion.h2 variants={slideUp} className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                ABTurns
              </motion.h2>
              <motion.p variants={slideUp} className="text-xl text-muted-foreground mb-8 text-balance">
                A revolutionary SaaS platform for nail salon management. Serving 19 active shops with over 5,600+ tracked turns.
              </motion.p>

              <motion.div variants={slideUp} className="grid grid-cols-3 gap-8 py-8 border-t border-border mb-8">
                <div>
                  <div className="text-3xl font-bold bg-clip-text text-transparent bg-[image:var(--luxury-gradient)]">19</div>
                  <div className="text-sm text-muted-foreground">Active Shops</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-clip-text text-transparent bg-[image:var(--luxury-gradient)]">5.6k+</div>
                  <div className="text-sm text-muted-foreground">Technicians</div>
                </div>
                <div>
                  <div className="text-3xl font-bold bg-clip-text text-transparent bg-[image:var(--luxury-gradient)]">100%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
              </motion.div>

              <motion.div variants={slideUp}>
                <Link href="/portfolio" className="border-b border-primary pb-1 text-lg font-medium hover:text-muted-foreground transition-colors">
                  Read full case study
                </Link>
              </motion.div>
            </motion.div>

            {/* Mockup Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-[var(--luxury-glow)] border border-white/10 glass bg-white/5">
                <Image
                  src="/abturns_saas_dashboard_light_simple_1767678759502.png"
                  alt="ABTurns Simple Dashboard"
                  width={1024}
                  height={1024}
                  className="w-full h-auto"
                />
              </div>

              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[image:var(--luxury-gradient)] opacity-10 blur-[100px] -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy / Why Us */}
      <section className="py-32 bg-primary text-primary-foreground section-dark relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-foreground"
          >
            Efficiency. Innovation. Integrity.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance"
          >
            We believe that great software should be invisible—it just works.
            Our solutions are built to scale, designed to perform, and engineered to last.
          </motion.p>
        </div>
      </section>
    </div>
  );
}
