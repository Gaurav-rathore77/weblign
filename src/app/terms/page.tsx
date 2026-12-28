import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { siteUrl } from '@/constants';
import { UPDATED, termsSections } from './content';

export const metadata: Metadata = {
  title: { absolute: 'Terms of Service | Weblign' },
  description:
    'Review the terms governing Weblign services, including scope, proposals, payments, intellectual property, revisions, and liability.',
  keywords: ['Terms of Service', 'Weblign Terms', 'Service Agreement', 'Project Terms'],
  alternates: { canonical: `${siteUrl}/terms` },
  openGraph: {
    title: 'Terms of Service | Weblign',
    description:
      'The terms governing Weblign services, scope, payments, IP, revisions, and liability.',
    type: 'article',
    url: `${siteUrl}/terms`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign Terms of Service' }],
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      badge="Legal"
      title="Terms of"
      highlight="Service"
      intro="The ground rules for working together — scope, payment, ownership, revisions and liability. Anything specific is confirmed in your written contract."
      updated={UPDATED}
      sections={termsSections}
    />
  );
}