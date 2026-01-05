import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | Le Solutions & Holdings LLC',
  description: 'Explore our portfolio of software projects and solutions including ABTurns nail salon management system.',
};

export default function PortfolioPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600">
              Showcasing the software solutions we&apos;ve built and the impact they&apos;ve made
              for businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Project - ABTurns */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1 rounded-full">
              Featured Project
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Project Visual */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-12 text-white">
              <div className="text-center">
                <div className="w-32 h-32 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8">
                  <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4">ABTurns</h2>
                <p className="text-blue-100 text-lg">
                  Multi-Tenant Nail Salon Turn Management System
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="bg-white/10 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold mb-1">19</div>
                  <div className="text-blue-100 text-sm">Active Shops</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold mb-1">5,662+</div>
                  <div className="text-blue-100 text-sm">Turns Tracked</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold mb-1">168</div>
                  <div className="text-blue-100 text-sm">Technicians</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-6 text-center">
                  <div className="text-4xl font-bold mb-1">3,865</div>
                  <div className="text-blue-100 text-sm">Customer Visits</div>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Transforming Nail Salon Operations
              </h3>

              <div className="prose prose-lg text-gray-600 mb-8">
                <p>
                  ABTurns is a comprehensive SaaS platform designed specifically for nail salons
                  to manage their turn-based service system. The platform enables fair distribution
                  of customers among technicians while providing complete business management tools.
                </p>
              </div>

              {/* Key Features */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Real-time Turn Board',
                    'Fair Ranking Algorithm',
                    'Customer Queue Management',
                    'Time Tracking & Clock In/Out',
                    'Multi-tier Penalty System',
                    'Admin Portal with PIN',
                    'SMS Notifications',
                    'Cross-device Sync',
                    'Service Categories',
                    'Technician Skills',
                    'Appointment System',
                    'Discrepancy Review',
                  ].map((feature) => (
                    <div key={feature} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Next.js 15',
                    'React 19',
                    'TypeScript',
                    'Tailwind CSS 4',
                    'Supabase',
                    'PostgreSQL',
                    'Vercel',
                    'Twilio SMS',
                    'Real-time Subscriptions',
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture Highlights */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Architecture Highlights</h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Multi-tenant architecture with complete data isolation
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Real-time synchronization across all connected devices
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Row Level Security (RLS) for all database tables
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Optimistic updates with conflict resolution
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects Coming Soon */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">More Projects</h2>
            <p className="text-xl text-gray-600">
              Additional projects and solutions currently in development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Coming Soon Card 1 */}
            <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <div className="inline-block bg-gray-100 text-gray-600 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                Coming Soon
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Web Development Services</h3>
              <p className="text-gray-600">
                Custom website development for businesses looking to establish or enhance their online presence.
              </p>
            </div>

            {/* Coming Soon Card 2 */}
            <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <div className="inline-block bg-gray-100 text-gray-600 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                Coming Soon
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">SaaS Applications</h3>
              <p className="text-gray-600">
                Additional industry-specific SaaS solutions built on our proven multi-tenant architecture.
              </p>
            </div>

            {/* Coming Soon Card 3 */}
            <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="inline-block bg-gray-100 text-gray-600 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                Coming Soon
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Mobile Applications</h3>
              <p className="text-gray-600">
                Cross-platform mobile applications for businesses needing mobile-first solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let&apos;s discuss how we can bring your vision to life with our expertise.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-gray-900 px-10 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
