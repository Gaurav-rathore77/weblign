import type { Metadata } from 'next';
import ContactHero from '@/components/contact-page/ContactHero';
import ContactForm from '@/components/contact-page/ContactForm';
import ContactCTA from '@/components/contact-page/ContactCTA';
import Reveal from '@/components/common/Reveal';
import { getSiteSettings } from '@/lib/site-content';
import { siteUrl } from '@/constants';

export const metadata: Metadata = {
  title: { absolute: 'Contact Weblign | Get a Free Consultation' },
  description:
    'Contact Weblign to discuss your website, app, CRM, or custom software project. Share your requirements and get a clear next step within 24 hours.',
  keywords: [
    'Contact Weblign',
    'Web Development Inquiry',
    'Project Consultation',
    'Hire Web Developers India',
    'Custom Software Consultation',
  ],
  openGraph: {
    title: 'Contact Weblign | Get a Free Consultation',
    description:
      'Have a project in mind? Share your requirements and get a clear next step from the Weblign team.',
    type: 'website',
    url: `${siteUrl}/contact`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact Weblign' }],
  },
  alternates: { canonical: `${siteUrl}/contact` },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Weblign | Get a Free Consultation',
    description: 'Share your project requirements and get a clear next step from the Weblign team.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact Weblign' }],
  },
};

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <ContactHero />
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactForm contact={settings.contact} />
        </div>
      </section>
      <section className="bg-zinc-100/60 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ContactCTA />
          </Reveal>
        </div>
      </section>
    </>
  );
}
