import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

interface FeaturePageProps {
  params: {
    feature: string;
  };
}

export default function FeaturePage({ params }: FeaturePageProps) {
  const { feature } = params;

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 capitalize">
            {feature.replace('-', ' ')}
          </h1>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-6">
              This is a placeholder page for the <strong>{feature}</strong> feature.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-blue-900 mb-2">
                Development Note
              </h2>
              <p className="text-blue-800">
                This page serves as a template for feature-specific pages. You can customize this page
                or create additional pages within the <code className="bg-blue-100 px-2 py-1 rounded">
                  src/app/[feature]/
                </code> directory.
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Getting Started
              </h2>
              <p className="text-gray-700 mb-4">
                To customize this feature page:
              </p>
              <ol className="list-decimal list-inside text-gray-700 space-y-2">
                <li>Rename the <code className="bg-gray-100 px-2 py-1 rounded">[feature]</code> directory to your specific feature name</li>
                <li>Update the page content and styling</li>
                <li>Add any necessary components or functionality</li>
                <li>Create additional sub-pages as needed</li>
              </ol>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Example Content
              </h2>
              <p className="text-gray-700 mb-4">
                This is where you would add your feature-specific content, such as:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Feature descriptions and benefits</li>
                <li>User guides and documentation</li>
                <li>Interactive components and forms</li>
                <li>Data visualization and analytics</li>
                <li>Settings and configuration options</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
