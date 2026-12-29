import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/hero/Hero';
import TrustValueStrip from '@/components/home/TrustValueStrip';
import ProblemSolution from '@/components/home/ProblemSolution';
import HomeServices from '@/components/home/HomeServices';
import EngineeringCapabilities from '@/components/home/EngineeringCapabilities';
import TechnologyEcosystem from '@/components/home/TechnologyEcosystem';
import FeaturedWork from '@/components/home/FeaturedWork';

const DigitalExperiences = dynamic(() => import('@/components/home/DigitalExperiences'));
import IndustriesWeHelp from '@/components/home/IndustriesWeHelp';
import WhyWeblign from '@/components/home/WhyWeblign';
import HomeProcess from '@/components/home/HomeProcess';
import PricingPreview from '@/components/home/PricingPreview';
import HomeFaq from '@/components/home/HomeFaq';
import HomeFinalCta from '@/components/home/HomeFinalCta';
import {
  ClientLogos,
  ReviewBadges,
  ReviewJsonLd,
  StatsStrip,
  TestimonialsSection,
} from '@/components/social-proof';
import { getProjects } from '@/lib/site-content';
import { siteUrl, siteName } from '@/constants';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    absolute: 'Web Development Company in Noida, Delhi NCR | Weblign',
  },
  description:
    'Weblign builds websites, CRM systems, e-commerce stores, mobile apps, and business automation solutions for growing businesses in Noida, Delhi NCR, and across India.',
  keywords: [
    'Web Development Company Noida',
    'Web Design Company Delhi NCR',
    'Custom Software Development India',
    'CRM Development',
    'Business Automation',
    'E-commerce Development',
    'Mobile App Development',
    'Digital Agency India',
  ],
  authors: [{ name: 'Weblign' }],
  creator: 'Weblign',
  publisher: 'Weblign',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName,
    title: 'Web Development Company in Noida, Delhi NCR | Weblign',
    description:
      'Websites, CRM systems, e-commerce, mobile apps, and business automation built for growing businesses in Noida, Delhi NCR, and across India.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Weblign - Web Development Company in Noida',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development Company in Noida, Delhi NCR | Weblign',
    description:
      'Websites, CRM systems, e-commerce, mobile apps, and business automation built for growing businesses in Noida, Delhi NCR, and across India.',
    creator: '@weblign',
    images: ['/opengraph-image'],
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
  alternates: {
    canonical: siteUrl,
  },
};

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Hero />
      <TrustValueStrip />
      <ProblemSolution />
      <HomeServices />
      <DigitalExperiences />
      <EngineeringCapabilities />
      <TechnologyEcosystem />
      <FeaturedWork projects={projects} />
      <StatsStrip />
      <TestimonialsSection />
      <ClientLogos />
      <ReviewBadges />
      <ReviewJsonLd />
      <IndustriesWeHelp />
      <WhyWeblign />
      <HomeProcess />
      <PricingPreview />
      <HomeFaq />
      <HomeFinalCta />
    </>
  );
}
