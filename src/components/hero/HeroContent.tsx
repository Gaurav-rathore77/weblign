'use client';

import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import HeroButtons from './HeroButtons';
import HeroStats from './HeroStats';
import { heroContent } from '@/data/hero';

const BLUE = '#2563EB';

const { headline, subheading, accentWords } = heroContent;
const words = headline.split(' ');
const accentSet = new Set(accentWords.map((word) => word.replace(/[.,]/g, '')));

const HeroContent = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative z-10 flex flex-col items-start">
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-400 sm:text-xs"
      >
        <span
          aria-hidden="true"
          className="h-px w-8 rounded-full"
          style={{ background: `linear-gradient(90deg, ${BLUE}, rgba(37,99,235,0))` }}
        />
        Digital Engineering Studio
      </motion.p>

      {/*
        The words stay as real, space-separated text nodes in the DOM so screen
        readers and crawlers see the normal headline. Only opacity/transform are
        animated, and reduced-motion users get the static text immediately.
      */}
      <h1 className="mt-3 max-w-[19ch] text-balance text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:max-w-[21ch] sm:text-5xl md:text-6xl xl:text-[4.1rem]">
        <motion.span
          className="inline"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.035,
                delayChildren: reduceMotion ? 0 : 0.12,
              },
            },
          }}
        >
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <motion.span
                className="inline-block"
                style={{
                  color: accentSet.has(word.replace(/[.,]/g, '')) ? BLUE : '#FFFFFF',
                }}
                variants={{
                  hidden: { opacity: 0, y: '0.55em', filter: 'blur(8px)' },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                {word}
              </motion.span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </motion.span>
      </h1>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg sm:leading-relaxed"
      >
        {subheading}
      </motion.p>

      <div className="mt-5 w-full sm:mt-7 sm:w-auto">
        <HeroButtons />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.78, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 w-full border-t border-white/10 pt-5"
      >
        <HeroStats />
      </motion.div>
    </div>
  );
};

export default HeroContent;
