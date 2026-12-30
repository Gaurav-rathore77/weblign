'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  HiOutlineArrowTopRightOnSquare,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi2';
import { heroProjects } from '@/data/hero';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** 3D tech composition with real project screenshot carousel at center. */
const HeroIllustration = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [showDecor, setShowDecor] = useState(false);
  const project = heroProjects[active];
  const total = heroProjects.length;

  useEffect(() => {
    // Render decorative desktop-only floating images only on >=sm to avoid mobile downloads.
    const media = window.matchMedia('(min-width: 640px)');
    const update = () => setShowDecor(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);

  const go = (direction: -1 | 1) => {
    setActive((current) => (current + direction + total) % total);
  };

  return (
    <div className="relative mx-auto w-full max-w-[38rem] lg:max-w-none" style={{ perspective: '1200px' }}>
      {/* ambient glow behind composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 40% 35%, rgba(37,99,235,0.28), transparent 42%), radial-gradient(circle at 72% 65%, rgba(37,99,235,0.16), transparent 46%)',
        }}
      />

      {showDecor && (
        <>
      {/* floating glass panel - top left */}
      <motion.div
        aria-hidden="true"
        className="absolute left-0 top-0 z-20 hidden w-44 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:block lg:-left-10 lg:-top-2"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -10, 0] }}
        transition={reduceMotion ? undefined : { opacity: { duration: 0.6, delay: 0.4 }, y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 } }}
        style={{ rotate: -2 }}
      >
        <div className="relative h-20 w-full">
          <Image src="/images/hero/hero-dashboard.jpg" alt="" fill sizes="176px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent" />
        </div>
        <div className="p-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-200">Live System</span>
          </div>
          <p className="mt-1 text-[10px] text-zinc-400">Performance optimized</p>
        </div>
      </motion.div>

      {/* floating glass panel - right */}
      <motion.div
        aria-hidden="true"
        className="absolute right-0 top-2 z-20 hidden w-40 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:block lg:-right-8 lg:top-8"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -12, 0] }}
        transition={reduceMotion ? undefined : { opacity: { duration: 0.6, delay: 0.55 }, y: { duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 } }}
        style={{ rotate: 2 }}
      >
        <div className="relative h-20 w-full">
          <Image src="/images/hero/hero-tech.jpg" alt="" fill sizes="160px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-transparent to-transparent" />
        </div>
        <div className="p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-200">Automation</p>
          <p className="mt-1 text-[10px] text-zinc-400">Smart workflow systems</p>
        </div>
      </motion.div>

      {/* floating glass panel - bottom left */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-10 left-0 z-20 hidden rounded-2xl border border-white/10 bg-[#0f1420]/85 px-3 py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:flex sm:items-center sm:gap-3 lg:-left-10 lg:bottom-8"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0] }}
        transition={reduceMotion ? undefined : { opacity: { duration: 0.6, delay: 0.7 }, y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1 } }}
      >
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 ring-1 ring-blue-400/30">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.95)]" />
          <span className="absolute inset-0 rounded-xl border border-blue-400/20" />
        </div>
        <div>
          <p className="text-[10px] font-semibold text-white">AI & CRM Ready</p>
          <p className="text-[10px] text-zinc-400">Smart business systems</p>
        </div>
      </motion.div>

      {/* floating node badge - bottom right */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-12 right-0 z-20 hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:flex lg:-right-8 lg:bottom-10"
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: [0, -9, 0] }}
        transition={reduceMotion ? undefined : { opacity: { duration: 0.6, delay: 0.8 }, y: { duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 } }}
      >
        <span className="relative flex h-2.5 w-2.5">
          {!reduceMotion && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />}
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
        </span>
        <span className="text-[10px] font-medium text-zinc-200">Secure & Responsive</span>
      </motion.div>

              </>
      )}

      {/* main 3D card */}
      <motion.div
        initial={false}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Live project screenshots"
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1116]/95 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.04)_inset,0_0_60px_-20px_rgba(37,99,235,0.35)] backdrop-blur-xl"
        >
          {/* top glow edge */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent" />

          {/* Browser chrome */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-2.5 sm:px-5">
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
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={active === 0}
                fetchPriority={active === 0 ? 'high' : 'auto'}
                quality={65}
                sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) min(100vw - 3rem, 38rem), (max-width: 1280px) 55vw, 700px"
                className="object-cover object-top"
              />
            </motion.div>

            {/* overlay gradient for depth */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1116]/35 via-transparent to-transparent" />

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
