import { ratedTestimonials } from '@/data/testimonials';
import { siteUrl } from '@/constants';

/**
 * Review + AggregateRating JSON-LD. Emitted only when real testimonials with
 * valid 1–5 ratings exist; placeholder data never reaches structured data.
 */
const ReviewJsonLd = () => {
  if (ratedTestimonials.length === 0) return null;

  const sum = ratedTestimonials.reduce((total, item) => total + item.rating, 0);
  const average = Math.round((sum / ratedTestimonials.length) * 10) / 10;

  const schema = [
    ...ratedTestimonials.map((item) => ({
      '@context': 'https://schema.org',
      '@type': 'Review',
      reviewBody: item.quote,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: item.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: { '@type': 'Person', name: item.name },
      publisher: { '@type': 'Organization', name: 'Weblign', url: siteUrl },
      itemReviewed: { '@type': 'Organization', name: 'Weblign', url: siteUrl },
    })),
    {
      '@context': 'https://schema.org',
      '@type': 'AggregateRating',
      ratingValue: average,
      reviewCount: ratedTestimonials.length,
      bestRating: 5,
      worstRating: 1,
      itemReviewed: { '@type': 'Organization', name: 'Weblign', url: siteUrl },
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default ReviewJsonLd;
