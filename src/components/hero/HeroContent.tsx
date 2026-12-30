import { Fragment } from 'react';
import HeroButtons from './HeroButtons';
import HeroStats from './HeroStats';
import { heroContent } from '@/data/hero';

const BLUE = '#2563EB';

const { headline, subheading, accentWords } = heroContent;
const words = headline.split(' ');
const accentSet = new Set(accentWords.map((word) => word.replace(/[.,]/g, '')));

const HeroContent = () => {
  return (
    <div className="relative z-10 flex flex-col items-start">
      <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-400 sm:text-xs">
        <span
          aria-hidden="true"
          className="h-px w-8 rounded-full"
          style={{ background: `linear-gradient(90deg, ${BLUE}, rgba(37,99,235,0))` }}
        />
        Digital Engineering Studio
      </p>

      {/*
        The words stay as real, space-separated text nodes in the DOM so screen
        readers and crawlers see the normal headline. Rendered visibly on first paint for LCP.
      */}
      <h1 className="mt-3 max-w-[19ch] text-balance text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:max-w-[21ch] sm:text-5xl md:text-6xl xl:text-[4.1rem]">
        <span className="inline">
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span
                className="inline-block"
                style={{
                  color: accentSet.has(word.replace(/[.,]/g, '')) ? BLUE : '#FFFFFF',
                }}
              >
                {word}
              </span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </span>
      </h1>

      <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg sm:leading-relaxed">
        {subheading}
      </p>

      <div className="mt-5 w-full sm:mt-7 sm:w-auto">
        <HeroButtons />
      </div>

      <div className="mt-5 w-full border-t border-white/10 pt-5">
        <HeroStats />
      </div>
    </div>
  );
};

export default HeroContent;
