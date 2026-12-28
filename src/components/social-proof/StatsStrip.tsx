import { visibleSocialProofStats } from '@/data/stats';

/** Social-proof numbers. Renders nothing until verified values are filled in. */
const StatsStrip = () => {
  if (visibleSocialProofStats.length === 0) return null;

  return (
    <section aria-label="Weblign at a glance" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
          {visibleSocialProofStats.map((stat) => (
            <div key={stat.id} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm text-zinc-600">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsStrip;
