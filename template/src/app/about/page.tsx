import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            About Us
          </h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              We are a modern technology company focused on building innovative solutions that make a difference.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-700 mb-4">
                To empower businesses and individuals through cutting-edge technology solutions that are both powerful and easy to use.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Vision
              </h2>
              <p className="text-gray-700 mb-4">
                To be the leading provider of innovative technology solutions that transform how people work and live.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Values
              </h2>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                <li>Innovation - We constantly push the boundaries of what's possible</li>
                <li>Quality - We deliver solutions that exceed expectations</li>
                <li>Integrity - We operate with honesty and transparency</li>
                <li>Collaboration - We work together to achieve common goals</li>
                <li>Customer Focus - Our customers' success is our success</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Team
              </h2>
              <p className="text-gray-700 mb-4">
                We are a diverse team of passionate professionals who bring together expertise in technology, design, and business to create exceptional solutions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Contact Us
              </h2>
              <p className="text-gray-700 mb-4">
                Get in touch with us at{' '}
                <a href="mailto:hello@example.com" className="text-indigo-600 hover:text-indigo-500">
                  hello@example.com
                </a>{' '}
                or visit our{' '}
                <a href="/contact" className="text-indigo-600 hover:text-indigo-500">
                  contact page
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
