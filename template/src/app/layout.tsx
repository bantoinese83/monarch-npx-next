import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ToastProvider } from '@/components/ui/Toast';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { SkipLink } from '@/components/ui/SkipLink';
import { generateSEOTags } from '@/lib/seo';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const seo = generateSEOTags({
  title: 'My Next.js App',
  description: 'A modern Next.js application with TypeScript and Tailwind CSS',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  url: 'https://myapp.com',
  image: '/og-image.jpg',
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: 'Your Name' }],
  viewport: 'width=device-width, initial-scale=1',
  manifest: '/manifest.json',
  themeColor: '#3b82f6',
  openGraph: {
    title: seo['og:title'],
    description: seo['og:description'],
    url: seo['og:url'],
    siteName: seo['og:site_name'],
    images: [
      {
        url: seo['og:image'],
        width: 1200,
        height: 630,
        alt: seo['og:title'],
      },
    ],
    locale: seo['og:locale'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seo['twitter:title'],
    description: seo['twitter:description'],
    images: [seo['twitter:image']],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <SkipLink href="#main">Skip to main content</SkipLink>
        <ErrorBoundary>
          <ToastProvider>
            <div className="min-h-screen bg-background">
              <main id="main">
                {children}
              </main>
            </div>
          </ToastProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
