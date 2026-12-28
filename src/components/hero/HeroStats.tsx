import { visibleHeroStats } from '@/data/stats';

/** Compact trust strip shown directly under the homepage hero CTAs. */
const HeroStats = () => {
  if (visibleHeroStats.length === 0) return null;

  return (
    <dl className="flex flex-wrap items-baseline gap-x-7 gap-y-3 sm:gap-x-10">
      {visibleHeroStats.map((stat) => (
        <div key={stat.id} className="flex items-baseline gap-2">
          <dt className="sr-only">
            {stat.id === 'location' ? 'Location' : stat.label}
          </dt>
          <dd className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-base font-semibold text-white sm:text-lg">
              {stat.value}
              {stat.suffix}
            </span>
            {stat.label ? (
              <span className="text-xs text-zinc-400 sm:text-sm">{stat.label}</span>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default HeroStats;
