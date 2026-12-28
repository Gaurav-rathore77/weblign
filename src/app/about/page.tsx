import type { Metadata } from 'next';
import AboutHero from '@/components/about-page/AboutHero';
import AboutStory from '@/components/about-page/AboutStory';
import AboutTeam from '@/components/about-page/AboutTeam';
import AboutCTA from '@/components/about-page/AboutCTA';
import AboutPageJsonLd from '@/components/about-page/AboutPageJsonLd';
import {
  ClientLogos,
  ReviewBadges,
  ReviewJsonLd,
  StatsStrip,
  TestimonialsSection,
} from '@/components/social-proof';
import { siteUrl } from '@/constants';

export const metadata: Metadata = {
  title: { absolute: 'About Weblign | Web Development Company in Noida' },
  description:
    'Learn about Weblign, a Noida-based web development company building websites, web apps, and custom software with a clear process and practical business focus.',
  keywords: [
    'About Weblign',
    'Web Development Company Noida',
    'Custom Software Development',
    'Business Website Development',
    'Weblign Team',
  ],
  openGraph: {
    title: 'About Weblign | Web Development Company in Noida',
    description:
      'Learn about Weblign, our process, and how we build practical websites, apps, and custom software for growing businesses.',
    type: 'website',
    url: `${siteUrl}/about`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About Weblign' }],
  },
  alternates: { canonical: `${siteUrl}/about` },
  twitter: {
    card: 'summary_large_image',
    title: 'About Weblign | Web Development Company in Noida',
    description:
      'Learn about Weblign, our process, and how we build practical websites, apps, and custom software for growing businesses.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About Weblign' }],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <AboutTeam />
      <StatsStrip />
      <TestimonialsSection />
      <ClientLogos />
      <ReviewBadges />
      <ReviewJsonLd />
      <AboutCTA />
      <AboutPageJsonLd />
    </>
  );
}
