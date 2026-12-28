/**
 * External review profiles used by the "Rated on Google / Clutch" badge.
 *
 * RULES
 * - Leave the array empty until real, publicly verifiable profile URLs exist.
 * - Never invent a rating, review count or profile URL.
 */

export interface ReviewProfile {
  id: string;
  /** Short label shown on the badge, e.g. "Google Reviews". */
  label: string;
  /** Full https:// URL to the public review profile. */
  url: string;
  placeholder?: boolean;
}

// TODO(fill manually): add real profile URLs, e.g.
// { id: 'google', label: 'Google Reviews', url: 'https://...' }
export const reviewProfiles: readonly ReviewProfile[] = [];

export const visibleReviewProfiles: readonly ReviewProfile[] = reviewProfiles.filter(
  (profile) =>
    profile.placeholder !== true &&
    profile.url.trim().startsWith('https://') &&
    profile.label.trim().length > 0 &&
    !/TODO/i.test(profile.label),
);
