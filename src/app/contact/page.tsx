'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer } from '@/lib/animations';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate generic submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.h1 variants={slideUp} className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
            Get in Touch
          </motion.h1>
          <motion.p variants={fadeIn} className="text-xl text-muted-foreground">
            Have a project in mind? Let&apos;s build it together.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-sm"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent</h3>
              <p className="text-muted-foreground mb-8">We&apos;ll get back to you shortly.</p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="text-primary font-medium hover:opacity-70 transition-opacity underline-offset-4 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium ml-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-secondary/50 border-0 rounded-xl px-4 py-3 placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-secondary/50 border-0 rounded-xl px-4 py-3 placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-secondary/50 border-0 rounded-xl px-4 py-3 placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-medium text-lg hover:opacity-90 transition-opacity disabled:opacity-70"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center"
        >
          <div>
            <h4 className="font-semibold mb-1">Email</h4>
            <p className="text-muted-foreground text-sm">contact@lesolutionsholdings.com</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Office</h4>
            <p className="text-muted-foreground text-sm">United States</p>
          </div>
          <div>
            <h4 className="font-semibold mb-1">Hours</h4>
            <p className="text-muted-foreground text-sm">Mon-Fri, 9am - 6pm</p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
