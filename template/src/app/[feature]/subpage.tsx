import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface SubpageProps {
  params: {
    feature: string;
  };
}

export default function Subpage({ params }: SubpageProps) {
  const { feature } = params;

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 capitalize">
            {feature.replace('-', ' ')} - Subpage
          </h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              This is a placeholder subpage for the <strong>{feature}</strong> feature.
            </p>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-yellow-900 mb-2">
                Subpage Template
              </h2>
              <p className="text-yellow-800">
                This subpage can be used for additional content related to your feature,
                such as detailed views, settings, or secondary functionality.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Usage Examples
              </h2>
              <p className="text-gray-700 mb-4">
                This subpage template can be used for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Detailed item views</li>
                <li>Settings and configuration pages</li>
                <li>Help and documentation sections</li>
                <li>User profile or account management</li>
                <li>Data analysis and reporting</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Navigation
              </h2>
              <p className="text-gray-700 mb-4">
                You can navigate between the main feature page and this subpage using Next.js routing.
                The URL structure would be:
              </p>
              <div className="bg-gray-100 p-4 rounded-lg">
                <code className="text-sm">
                  /{feature} - Main feature page<br />
                  /{feature}/subpage - This subpage
                </code>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
