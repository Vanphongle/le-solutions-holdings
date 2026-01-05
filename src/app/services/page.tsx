import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Le Solutions & Holdings LLC',
  description: 'Software development, web solutions, IT consulting, and investment services from Le Solutions & Holdings LLC.',
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Services
            </h1>
            <p className="text-xl text-gray-600">
              Comprehensive technology solutions and strategic investments to help your business thrive
            </p>
          </div>
        </div>
      </section>

      {/* Software Development */}
      <section id="software" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Software Development</h2>
              <p className="text-lg text-gray-600 mb-8">
                Custom software solutions designed and built to solve your specific business challenges.
                We specialize in creating robust, scalable applications using modern technologies.
              </p>
              <ul className="space-y-4">
                {[
                  'Custom SaaS Applications',
                  'Business Process Automation',
                  'API Development & Integration',
                  'Database Design & Optimization',
                  'Real-time Systems & Websockets',
                  'Cloud-native Architecture',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Technologies We Use</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Node.js',
                  'PostgreSQL',
                  'Supabase',
                  'Tailwind CSS',
                  'REST APIs',
                ].map((tech) => (
                  <div key={tech} className="bg-white/10 rounded-lg px-4 py-3 text-center">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Web Solutions */}
      <section id="web" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-green-500 to-emerald-700 rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">What You Get</h3>
              <ul className="space-y-4">
                {[
                  'Modern, responsive design',
                  'Fast loading performance',
                  'SEO optimization',
                  'Mobile-first approach',
                  'Analytics integration',
                  'Ongoing support',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Web Solutions</h2>
              <p className="text-lg text-gray-600 mb-8">
                Professional websites and web applications that represent your brand and engage
                your customers. From landing pages to full-featured web platforms.
              </p>
              <ul className="space-y-4">
                {[
                  'Business Websites',
                  'E-commerce Platforms',
                  'Landing Pages',
                  'Web Applications',
                  'Content Management Systems',
                  'Progressive Web Apps (PWA)',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* IT Consulting */}
      <section id="consulting" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">IT Consulting</h2>
              <p className="text-lg text-gray-600 mb-8">
                Expert guidance on technology decisions, architecture planning, and digital transformation.
                We help you make informed choices that align with your business goals.
              </p>
              <ul className="space-y-4">
                {[
                  'Technology Strategy',
                  'Architecture Review',
                  'System Integration',
                  'Digital Transformation',
                  'Tech Stack Selection',
                  'Performance Optimization',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 text-purple-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Our Approach</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Discovery</h4>
                    <p className="text-purple-100 text-sm">Understanding your business and technical needs</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Analysis</h4>
                    <p className="text-purple-100 text-sm">Evaluating options and recommending solutions</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Implementation</h4>
                    <p className="text-purple-100 text-sm">Hands-on guidance through execution</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section id="investment" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Investment Focus</h3>
              <ul className="space-y-4">
                {[
                  'Technology startups',
                  'SaaS products',
                  'Digital platforms',
                  'Business acquisitions',
                  'Real estate ventures',
                  'Strategic partnerships',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Investment & Holdings</h2>
              <p className="text-lg text-gray-600 mb-8">
                Strategic investments in technology ventures and business opportunities.
                We invest in and grow businesses that create lasting value.
              </p>
              <ul className="space-y-4">
                {[
                  'Technology Investments',
                  'Business Development',
                  'Portfolio Management',
                  'Strategic Acquisitions',
                  'Growth Capital',
                  'Partnership Opportunities',
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <svg className="w-5 h-5 text-amber-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Let&apos;s discuss how our services can help achieve your goals.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-gray-900 px-10 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
