import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { siteUrl } from '@/constants';
import { UPDATED, privacySections } from './content';

export const metadata: Metadata = {
  title: { absolute: 'Privacy Policy | Weblign' },
  description:
    'Read how Weblign collects, uses, and protects personal information when you visit our website or contact us about a project.',
  keywords: ['Privacy Policy', 'Weblign Privacy', 'Data Protection', 'Website Privacy'],
  alternates: { canonical: `${siteUrl}/privacy` },
  openGraph: {
    title: 'Privacy Policy | Weblign',
    description:
      'How Weblign collects, uses, and protects personal information.',
    type: 'article',
    url: `${siteUrl}/privacy`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign Privacy Policy' }],
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      badge="Legal"
      title="Privacy"
      highlight="Policy"
      intro="What information we collect, why we collect it, and the choices you have. Written to be read, not to be skipped."
      updated={UPDATED}
      sections={privacySections}
    />
  );
}