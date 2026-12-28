import type { Metadata } from 'next';
import FaqPage from '@/components/faq-page/FaqPage';
import { allFaqs } from '@/components/faq-page/faqData';
import { siteUrl } from '@/constants';

export const metadata: Metadata = {
  title: { absolute: 'Web Development FAQs | Weblign' },
  description:
    'Find answers about Weblign project timelines, pricing, maintenance, technology, redesigns, and how our website and software process works.',
  keywords: [
    'Web Development FAQs',
    'Website Cost India',
    'Website Project Timeline',
    'Website Maintenance',
    'Weblign Process',
    'Custom Software India',
  ],
  alternates: { canonical: `${siteUrl}/faqs` },
  openGraph: {
    title: 'Web Development FAQs | Weblign',
    description:
      'Answers about timelines, pricing, maintenance, technology, and how Weblign projects work.',
    type: 'website',
    url: `${siteUrl}/faqs`,
    images: [
      { url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign FAQs' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development FAQs | Weblign',
    description:
      'Answers about timelines, pricing, maintenance, technology, and how Weblign projects work.',
    images: ['/opengraph-image'],
  },
};

/** FAQPage structured data, which is what earns the rich result in Google. */
const FaqJsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: allFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      }),
    }}
  />
);

export default function FaqsRoute() {
  return (
    <>
      <FaqJsonLd />
      <FaqPage />
    </>
  );
}