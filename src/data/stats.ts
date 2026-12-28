/**
 * Verified numbers for the homepage trust strip.
 *
 * RULES
 * - Leave `value` as an empty string until the number is verified.
 * - Stats with an empty value are hidden automatically and never render.
 * - Do not guess or inflate numbers; there are no placeholder metrics on the
 *   live site until these values are filled in manually.
 */

export interface HeroStat {
  id: 'projects' | 'years' | 'location';
  value: string;
  suffix?: string;
  label: string;
}

export const heroStats: readonly HeroStat[] = [
  // TODO(fill manually): verified count of delivered projects, e.g. "50".
  { id: 'projects', value: '', suffix: '+', label: 'projects delivered' },
  // TODO(fill manually): verified years in operation, e.g. "5".
  { id: 'years', value: '', suffix: '', label: 'years' },
  // Factual and safe to render from the existing contact data.
  { id: 'location', value: 'Based in Noida', suffix: '', label: '' },
];

/** Only stats with a real, non-empty value are shown. */
export const visibleHeroStats: readonly HeroStat[] = heroStats.filter(
  (stat) => stat.value.trim().length > 0,
);

/**
 * Numbers for the standalone social-proof strip. Separate from the hero trust
 * strip so the two never duplicate each other.
 *
 * RULES
 * - All entries are PLACEHOLDERS and render nothing until verified.
 * - Do not publish a number you cannot back up with records.
 */
export interface SocialProofStat {
  id: string;
  value: string;
  label: string;
  placeholder?: boolean;
}

export const socialProofStats: readonly SocialProofStat[] = [
  // TODO(fill manually): verified count of delivered projects.
  { id: 'projects', value: '', label: 'projects delivered', placeholder: true },
  // TODO(fill manually): verified years in operation.
  { id: 'years', value: '', label: 'years in operation', placeholder: true },
  // TODO(fill manually): verified number of businesses supported.
  { id: 'businesses', value: '', label: 'businesses supported', placeholder: true },
];

export const visibleSocialProofStats: readonly SocialProofStat[] =
  socialProofStats.filter(
    (stat) =>
      stat.placeholder !== true &&
      stat.value.trim().length > 0 &&
      !/TODO/i.test(stat.value),
  );
