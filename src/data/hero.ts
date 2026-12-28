/**
 * Homepage hero copy.
 *
 * The live site renders `DEFAULT_HERO_VARIANT` (A). Variants B and C are kept
 * here for A/B testing or copy swaps — change the constant below to switch,
 * no component edits needed.
 */

export type HeroVariantId = 'A' | 'B' | 'C';

export interface HeroVariant {
  id: HeroVariantId;
  /** Outcome-focused headline aimed at Indian SMBs. */
  headline: string;
  /** Words highlighted in the Weblign electric blue (punctuation-insensitive). */
  accentWords: readonly string[];
  /** Single line naming location and the core capabilities. */
  subheading: string;
}

export const heroVariants: Record<HeroVariantId, HeroVariant> = {
  A: {
    id: 'A',
    headline:
      'Websites and business systems that bring you more customers, and less manual work.',
    accentWords: ['more', 'customers', 'less', 'manual', 'work'],
    subheading:
      'Based in Noida, Delhi NCR — websites, CRM and automation for growing Indian businesses.',
  },
  B: {
    id: 'B',
    headline:
      'Get a faster website, a clearer sales pipeline, and more time for the work that matters.',
    accentWords: ['faster', 'clearer', 'more', 'time'],
    subheading:
      'Based in Noida, Delhi NCR — websites, CRM and automation for growing Indian businesses.',
  },
  C: {
    id: 'C',
    headline:
      'From more enquiries to smoother operations, digital systems built for the way Indian businesses work.',
    accentWords: ['more', 'enquiries', 'smoother', 'operations'],
    subheading:
      'Based in Noida, Delhi NCR — websites, CRM and automation for growing Indian businesses.',
  },
};

/** The variant rendered on the live homepage. */
export const DEFAULT_HERO_VARIANT: HeroVariantId = 'A';

export const heroContent: HeroVariant = heroVariants[DEFAULT_HERO_VARIANT];

/** Real project screenshots used in the hero carousel. */
export interface HeroProject {
  id: string;
  title: string;
  domain: string;
  image: string;
  imageAlt: string;
  href: string;
}

export const heroProjects: readonly HeroProject[] = [
  {
    id: 'icfei',
    title: 'ICFEI India – CRM & Learning Portal',
    domain: 'india.icfei.com',
    image: '/images/portfolio-icfei.webp',
    imageAlt: 'Screenshot of the ICFEI India CRM and learning portal',
    href: 'https://www.india.icfei.com/login',
  },
  {
    id: 'anita-printers',
    title: 'Anita Printers',
    domain: 'anitaprinters.in',
    image: '/images/projects/anita-printers.webp',
    imageAlt: 'Screenshot of the Anita Printers website',
    href: 'https://www.anitaprinters.in/',
  },
  {
    id: 'ad2print',
    title: 'AD2Print',
    domain: 'ad2print.in',
    image: '/images/projects/ad2print.webp',
    imageAlt: 'Screenshot of the AD2Print website',
    href: 'https://www.ad2print.in/',
  },
  {
    id: 'negi-caterer',
    title: 'Negi Caterer',
    domain: 'negicaterer.in',
    image: '/images/projects/negicaterer.webp',
    imageAlt: 'Screenshot of the Negi Caterer website',
    href: 'https://negicaterer.in/',
  },
];
