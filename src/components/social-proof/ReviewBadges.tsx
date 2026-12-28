import {
  HiOutlineArrowTopRightOnSquare,
  HiOutlineStar,
} from 'react-icons/hi2';
import { visibleReviewProfiles } from '@/data/profiles';

/** "Rated on Google / Clutch" badge. Hidden until real profile URLs exist. */
const ReviewBadges = () => {
  if (visibleReviewProfiles.length === 0) return null;

  return (
    <section aria-label="Review profiles" className="bg-white pb-14 sm:pb-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-semibold text-zinc-900">
          <HiOutlineStar className="h-4 w-4 text-primary" aria-hidden="true" />
          Rated on Google / Clutch
        </span>
        {visibleReviewProfiles.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-primary/30 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {profile.label}
            <HiOutlineArrowTopRightOnSquare className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default ReviewBadges;
