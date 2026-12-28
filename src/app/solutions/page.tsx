import type { Metadata } from 'next';
import { getProjects } from '@/lib/site-content';
import { siteUrl } from '@/constants';
import SolutionsPage from '@/components/solutions/SolutionsPage';

export const metadata: Metadata = {
  title: { absolute: 'Business Digital Solutions | Weblign' },
  description:
    'Explore Weblign digital solutions for business challenges, including websites, e-commerce, CRM, dashboards, mobile apps, and workflow automation.',
  keywords: [
    'Business Digital Solutions',
    'Custom Software Solutions',
    'CRM Solutions',
    'E-commerce Solutions',
    'Business Automation',
    'Digital Solutions for Businesses',
  ],
  alternates: { canonical: `${siteUrl}/solutions` },
  openGraph: {
    title: 'Business Digital Solutions | Weblign',
    description:
      'Practical digital solutions for websites, systems, mobile apps, and business automation.',
    type: 'website',
    url: `${siteUrl}/solutions`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Weblign Business Solutions' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Digital Solutions | Weblign',
    description:
      'Practical digital solutions for websites, systems, mobile apps, and business automation.',
    images: ['/opengraph-image'],
  },
};

export const dynamic = 'force-dynamic';

export default async function SolutionsRoute() {
  const projects = await getProjects();
  return <SolutionsPage projects={projects} />;
}
