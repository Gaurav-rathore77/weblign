import type { Metadata } from 'next';
import ServicesHero from '@/components/services-page/ServicesHero';
import ServicesGrid from '@/components/services-page/ServicesGrid';
import ServicesProcess from '@/components/services-page/ServicesProcess';
import ServicesCTA from '@/components/services-page/ServicesCTA';
import {
  ClientLogos,
  ReviewBadges,
  ReviewJsonLd,
  StatsStrip,
  TestimonialsSection,
} from '@/components/social-proof';
import { serviceDetails } from '@/components/services-page/servicesData';
import { getServices } from '@/lib/site-content';
import { siteUrl } from '@/constants';

export const metadata: Metadata = {
  title: { absolute: 'Web Development & Software Services | Weblign' },
  description:
    'Explore Weblign services including web development, UI/UX design, e-commerce, CRM dashboards, mobile apps, cloud solutions, and AI automation.',
  keywords: [
    'Web Development Services',
    'Mobile App Development',
    'UI/UX Design Services',
    'AI Automation Services',
    'E-commerce Development',
    'Custom Software Development',
    'CRM Dashboard Development',
    'Digital Agency Services India',
  ],
  openGraph: {
    title: 'Web Development & Software Services | Weblign',
    description:
      'End-to-end digital services from strategy and design to development, automation, and growth.',
    type: 'website',
    url: `${siteUrl}/services`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign Services' }],
  },
  alternates: { canonical: `${siteUrl}/services` },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development & Software Services | Weblign',
    description:
      'End-to-end digital services from strategy and design to development, automation, and growth.',
    images: ['/opengraph-image'],
  },
};

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const services = await getServices();
  const mergedServiceDetails = serviceDetails.map((detail) => {
    const editable = services.find((service) => service.id === detail.id);
    return editable
      ? {
          ...detail,
          title: editable.title || detail.title,
          description: editable.description || detail.description,
          heroHeadline: detail.heroHeadline,
          longDescription: editable.description || detail.longDescription,
          features: editable.features?.length ? editable.features : detail.features,
        }
      : detail;
  });

  return (
    <>
      <ServicesHero />
      <ServicesGrid serviceDetails={mergedServiceDetails} />
      <StatsStrip />
      <TestimonialsSection />
      <ClientLogos />
      <ReviewBadges />
      <ReviewJsonLd />
      <ServicesProcess />
      <ServicesCTA />
    </>
  );
}
