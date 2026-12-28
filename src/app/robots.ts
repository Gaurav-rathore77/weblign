import type { MetadataRoute } from 'next';
import { siteUrl } from '@/constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // Explicitly allow Next's public static assets so crawlers can fetch
        // CSS/JS and render the page; keep private data and admin routes blocked.
        allow: ['/', '/_next/static/'],
        disallow: ['/api/', '/admin/', '/_next/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
