import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-indigo-600">404</h1>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-600 mb-8">
              Sorry, we couldn't find the page you're looking for. The page might have been moved, deleted, or you entered the wrong URL.
            </p>
          </div>

          <div className="space-y-4">
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
            <div>
              <Button variant="outline" onClick={() => window.history.back()}>
                Go Back
              </Button>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Popular Pages
            </h3>
            <div className="space-y-2">
              <Link
                href="/about"
                className="block text-indigo-600 hover:text-indigo-500"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="block text-indigo-600 hover:text-indigo-500"
              >
                Contact
              </Link>
              <Link
                href="/dashboard"
                className="block text-indigo-600 hover:text-indigo-500"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
