'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  HiOutlineArrowTopRightOnSquare,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi2';
import { heroProjects } from '@/data/hero';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Props = {
  parallaxX?: number;
  parallaxY?: number;
};

/** Carousel of real project screenshots — no sample data or generated mockups. */
const HeroIllustration = ({ parallaxX = 0, parallaxY = 0 }: Props) => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const project = heroProjects[active];
  const total = heroProjects.length;

  const go = (direction: -1 | 1) => {
    setActive((current) => (current + direction + total) % total);
  };

  return (
    <div className="relative mx-auto w-full max-w-[38rem] lg:max-w-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 40% 35%, rgba(37,99,235,0.22), transparent 42%), radial-gradient(circle at 70% 65%, rgba(37,99,235,0.14), transparent 46%)',
        }}
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.965, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
        style={{
          transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
          willChange: parallaxX || parallaxY ? 'transform' : undefined,
        }}
      >
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Live project screenshots"
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116]/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.03)_inset] backdrop-blur-xl"
        >
          {/* Browser chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.02] px-4 py-2.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="truncate text-[10px] text-zinc-400">{project.domain}</span>
            </div>
            <span className="shrink-0 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-[10px] font-medium text-blue-200">
              Live project
            </span>
          </div>

          {/* Real screenshot */}
          <div className="relative aspect-[16/10] overflow-hidden bg-[#0B0E13]">
            <motion.div
              key={project.id}
              className="absolute inset-0"
              initial={reduceMotion ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={active === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project screenshot"
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:left-3"
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project screenshot"
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:right-3"
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption and live link */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{project.title}</p>
              <p className="truncate text-[11px] text-zinc-400">
                {project.domain} · Live project screenshot
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-[11px] tabular-nums text-zinc-400">
                {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 transition hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                Visit site
                <HiOutlineArrowTopRightOnSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {heroProjects.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show ${item.title} screenshot`}
              aria-current={index === active ? 'true' : undefined}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                index === active ? 'w-7 bg-[#2563EB]' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {project.title}, screenshot {active + 1} of {total}
        </p>
      </motion.div>
    </div>
  );
};

export default HeroIllustration;
