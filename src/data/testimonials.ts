/**
 * Client testimonials.
 *
 * RULES
 * - Every entry below is a PLACEHOLDER. Nothing renders until a real quote is
 *   added with `placeholder: false` (or the field removed).
 * - Never invent a name, company, role, rating or quote. Use only verified,
 *   permission-to-publish feedback.
 * - `photo` files belong in /public/images/testimonials/.
 * - `projectSlug` links to a case study on /portfolio.
 */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  photo?: string;
  projectSlug?: string;
  /** 1–5. Only numeric ratings contribute to Review/AggregateRating JSON-LD. */
  rating?: number;
  placeholder?: boolean;
}

export const testimonials: readonly Testimonial[] = [
  // TODO(fill manually): real client name, role, company, quote and rating.
  {
    id: 'testimonial-1',
    name: 'TODO: Real client name',
    role: 'TODO: Real role',
    company: 'TODO: Real company',
    quote: 'TODO: Paste a verified quote the client has approved for publication.',
    placeholder: true,
  },
  // TODO(fill manually): replace with the second real, approved testimonial.
  {
    id: 'testimonial-2',
    name: 'TODO: Real client name',
    role: 'TODO: Real role',
    company: 'TODO: Real company',
    quote: 'TODO: Paste a verified quote the client has approved for publication.',
    rating: 5,
    placeholder: true,
  },
  // TODO(fill manually): replace with the third real, approved testimonial.
  {
    id: 'testimonial-3',
    name: 'TODO: Real client name',
    role: 'TODO: Real role',
    company: 'TODO: Real company',
    quote: 'TODO: Paste a verified quote the client has approved for publication.',
    placeholder: true,
  },
];

function isPlaceholderText(value: string): boolean {
  return value.trim().length === 0 || /TODO/i.test(value);
}

/** Only real, approved testimonials are ever rendered or marked up. */
export function isRenderableTestimonial(item: Testimonial): boolean {
  return (
    item.placeholder !== true &&
    !isPlaceholderText(item.name) &&
    !isPlaceholderText(item.company) &&
    !isPlaceholderText(item.quote)
  );
}

export const visibleTestimonials: readonly Testimonial[] =
  testimonials.filter(isRenderableTestimonial);

type RatedTestimonial = Testimonial & { rating: number };

function hasValidRating(item: Testimonial): item is RatedTestimonial {
  return (
    typeof item.rating === 'number' && item.rating >= 1 && item.rating <= 5
  );
}

/** Real testimonials that also carry a valid 1–5 rating, for JSON-LD only. */
export const ratedTestimonials: readonly RatedTestimonial[] =
  visibleTestimonials.filter(hasValidRating);
