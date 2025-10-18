// SEO utilities and helpers

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile' | 'book' | 'music.song' | 'music.album' | 'music.playlist' | 'music.radio_station' | 'video.movie' | 'video.episode' | 'video.tv_show' | 'video.other';
  siteName?: string;
  locale?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
  noindex?: boolean;
  nofollow?: boolean;
  canonical?: string;
}

const DEFAULT_SEO: Required<SEOProps> = {
  title: 'My Next.js App',
  description: 'A modern Next.js application built with TypeScript and Tailwind CSS',
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  image: '/og-image.jpg',
  url: 'https://myapp.com',
  type: 'website',
  siteName: 'My Next.js App',
  locale: 'en_US',
  publishedTime: '',
  modifiedTime: '',
  author: '',
  section: '',
  tags: [],
  noindex: false,
  nofollow: false,
  canonical: '',
};

export function generateSEOTags(seo: SEOProps = {}): Record<string, string> {
  const merged = { ...DEFAULT_SEO, ...seo };
  
  const tags: Record<string, string> = {
    // Basic meta tags
    'title': merged.title,
    'description': merged.description,
    'keywords': merged.keywords.join(', '),
    
    // Open Graph tags
    'og:title': merged.title,
    'og:description': merged.description,
    'og:image': merged.image,
    'og:url': merged.url,
    'og:type': merged.type,
    'og:site_name': merged.siteName,
    'og:locale': merged.locale,
    
    // Twitter Card tags
    'twitter:card': 'summary_large_image',
    'twitter:title': merged.title,
    'twitter:description': merged.description,
    'twitter:image': merged.image,
    
    // Additional meta tags
    'robots': `${merged.noindex ? 'noindex' : 'index'}, ${merged.nofollow ? 'nofollow' : 'follow'}`,
    'canonical': merged.canonical || merged.url,
  };
  
  // Article specific tags
  if (merged.type === 'article') {
    if (merged.publishedTime) {
      tags['article:published_time'] = merged.publishedTime;
    }
    if (merged.modifiedTime) {
      tags['article:modified_time'] = merged.modifiedTime;
    }
    if (merged.author) {
      tags['article:author'] = merged.author;
    }
    if (merged.section) {
      tags['article:section'] = merged.section;
    }
    if (merged.tags.length > 0) {
      merged.tags.forEach(tag => {
        tags['article:tag'] = tag;
      });
    }
  }
  
  return tags;
}

// Generate structured data (JSON-LD)
export function generateStructuredData(seo: SEOProps = {}) {
  const merged = { ...DEFAULT_SEO, ...seo };
  
  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': merged.type === 'article' ? 'Article' : 'WebSite',
    name: merged.title,
    description: merged.description,
    url: merged.url,
    image: merged.image,
    publisher: {
      '@type': 'Organization',
      name: merged.siteName,
    },
  };
  
  if (merged.type === 'article') {
    return {
      ...baseStructuredData,
      '@type': 'Article',
      headline: merged.title,
      datePublished: merged.publishedTime,
      dateModified: merged.modifiedTime || merged.publishedTime,
      author: {
        '@type': 'Person',
        name: merged.author,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': merged.url,
      },
    };
  }
  
  return baseStructuredData;
}

// Generate sitemap data
export interface SitemapEntry {
  url: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function generateSitemap(entries: SitemapEntry[]): string {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(entry => `  <url>
    <loc>${entry.url}</loc>
    ${entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : ''}
    ${entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : ''}
    ${entry.priority ? `    <priority>${entry.priority}</priority>` : ''}
  </url>`).join('\n')}
</urlset>`;
  
  return sitemap;
}

// Generate robots.txt
export function generateRobotsTxt(
  sitemapUrl?: string,
  disallowPaths: string[] = ['/admin', '/api', '/_next']
): string {
  const robots = `User-agent: *
${disallowPaths.map(path => `Disallow: ${path}`).join('\n')}
${sitemapUrl ? `Sitemap: ${sitemapUrl}` : ''}`;
  
  return robots;
}

// Meta tag component for Next.js
export function generateMetaTags(seo: SEOProps = {}) {
  const tags = generateSEOTags(seo);
  
  return Object.entries(tags).map(([name, content]) => {
    if (name === 'title') {
      return { title: content };
    }
    
    if (name.startsWith('og:') || name.startsWith('twitter:')) {
      return { property: name, content };
    }
    
    return { name, content };
  });
}

// Page-specific SEO helpers
export const PAGE_SEO = {
  home: {
    title: 'Home - My Next.js App',
    description: 'Welcome to our modern Next.js application built with TypeScript and Tailwind CSS.',
    keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'home'],
  },
  about: {
    title: 'About Us - My Next.js App',
    description: 'Learn more about our company and our mission to build innovative technology solutions.',
    keywords: ['about', 'company', 'mission', 'team'],
  },
  contact: {
    title: 'Contact Us - My Next.js App',
    description: 'Get in touch with us. We\'d love to hear from you and answer any questions you may have.',
    keywords: ['contact', 'support', 'help', 'get in touch'],
  },
  dashboard: {
    title: 'Dashboard - My Next.js App',
    description: 'Access your personal dashboard to manage your account and view your data.',
    keywords: ['dashboard', 'account', 'profile', 'data'],
  },
};

// Performance monitoring for SEO
export function trackPageView(url: string, title: string) {
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: title,
      page_location: url,
    });
  }
}

// Image optimization for SEO
export function getOptimizedImageUrl(
  src: string,
  width: number,
  height: number,
  quality: number = 75
): string {
  // In a real application, you might use a service like Cloudinary or Next.js Image Optimization
  return `${src}?w=${width}&h=${height}&q=${quality}`;
}
