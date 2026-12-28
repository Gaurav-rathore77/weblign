import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { siteUrl } from '@/constants';
import { UPDATED, cookieSections } from './content';

export const metadata: Metadata = {
  title: { absolute: 'Cookie Policy | Weblign' },
  description:
    'Learn which cookies Weblign uses, why they are used, and how you can manage or disable cookies in your browser settings.',
  keywords: ['Cookie Policy', 'Weblign Cookies', 'Browser Cookie Settings', 'Website Cookies'],
  alternates: { canonical: `${siteUrl}/cookies` },
  openGraph: {
    title: 'Cookie Policy | Weblign',
    description:
      'Which cookies Weblign uses and how to control them in your browser.',
    type: 'article',
    url: `${siteUrl}/cookies`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign Cookie Policy' }],
  },
};

export default function CookiesPage() {
  return (
    <LegalPage
      badge="Legal"
      title="Cookie"
      highlight="Policy"
      intro="What cookies are, which ones we set, and how to turn any of them off. Short and practical."
      updated={UPDATED}
      sections={cookieSections}
    />
  );
}