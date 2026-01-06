'use client';

import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/lib/animations';

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mb-32"
        >
          <motion.h1 variants={slideUp} className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
            Who We Are
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            Le Solutions & Holdings LLC is a technology-focused company dedicated to building innovative software solutions and making strategic investments that create lasting value.
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={slideUp} className="text-3xl font-bold tracking-tighter mb-6">Our Story</motion.h2>
            <motion.div variants={fadeIn} className="prose prose-lg text-muted-foreground">
              <p className="mb-6">
                Founded with a clear mission to bridge the gap between innovative technology and real-world business needs, we believe that great software should solve real problems.
              </p>
              <p className="mb-6">
                Starting from hands-on experience in building production-ready applications, we&apos;ve grown into a company that not only develops custom software solutions but also invests in promising technology ventures.
              </p>
              <p>
                Our flagship product, ABTurns, exemplifies our approach - a comprehensive SaaS platform that transformed how nail salons manage their operations.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="bg-secondary/50 rounded-3xl p-10 md:p-14"
          >
            <motion.h2 variants={slideUp} className="text-3xl font-bold tracking-tighter mb-10">Core Values</motion.h2>

            <div className="space-y-12">
              <motion.div variants={slideUp}>
                <h3 className="text-xl font-semibold mb-2">Quality First</h3>
                <p className="text-muted-foreground">We deliver production-ready solutions that work reliably from day one. No shortcuts.</p>
              </motion.div>
              <motion.div variants={slideUp}>
                <h3 className="text-xl font-semibold mb-2">Innovation Driven</h3>
                <p className="text-muted-foreground">Embracing modern technologies and cutting-edge approaches to stay ahead of the curve.</p>
              </motion.div>
              <motion.div variants={slideUp}>
                <h3 className="text-xl font-semibold mb-2">Client Success</h3>
                <p className="text-muted-foreground">Your success is our success. We are deeply invested in your long-term outcomes.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
