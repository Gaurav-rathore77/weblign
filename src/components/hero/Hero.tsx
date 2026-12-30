'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import HeroContent from './HeroContent';
import HeroIllustration from './HeroIllustration';

const BLUE = '#2563EB';
const BLUE_SOFT = 'rgba(37, 99, 235,';

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 20, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 20, mass: 0.4 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const gridOpacity = useTransform(scrollYProgress, [0, 1], [0.22, 0.08]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 40]);

  useEffect(() => {
    if (reduceMotion) return;
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setEnableParallax(media.matches);
    update();
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!enableParallax || reduceMotion) return;
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    const onLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [enableParallax, reduceMotion, mouseX, mouseY]);

  const tiltRotateY = useTransform(smoothX, [-1, 1], [-6, 6]);
  const tiltRotateX = useTransform(smoothY, [-1, 1], [5, -5]);
  const glowX = useTransform(smoothX, [-1, 1], [-120, 120]);
  const glowY = useTransform(smoothY, [-1, 1], [-80, 80]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#09090B] text-white"
      style={{ perspective: '1200px' }}
    >
      {/* Background: charcoal base, blue radial lighting, architectural grid, fine technical lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#09090B]" />

        {/* blue lighting (static for performance) */}
        <div
          className="absolute -left-[15%] -top-[20%] h-[70%] w-[65%] rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${BLUE_SOFT}0.24) 0%, ${BLUE_SOFT}0.08) 35%, rgba(37,99,235,0) 70%)` }}
        />
        <div
          className="absolute -right-[10%] top-[10%] h-[55%] w-[55%] rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${BLUE_SOFT}0.18) 0%, ${BLUE_SOFT}0.05) 40%, rgba(37,99,235,0) 72%)` }}
        />
        <div
          className="absolute bottom-[-25%] left-[25%] h-[50%] w-[50%] rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${BLUE_SOFT}0.14) 0%, rgba(37,99,235,0) 70%)` }}
        />

        {/* mouse-reactive glow */}
        <motion.div
          className="absolute left-1/2 top-[35%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            x: enableParallax ? glowX : 0,
            y: enableParallax ? glowY : 0,
            background: 'radial-gradient(circle, rgba(37,99,235,0.20) 0%, rgba(37,99,235,0.07) 35%, rgba(37,99,235,0) 70%)',
          }}
        />

        {/* architectural grid */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: reduceMotion ? 0.16 : gridOpacity,
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 85% 70% at 60% 40%, #000 20%, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 70% at 60% 40%, #000 20%, transparent 78%)',
          }}
        />

        {/* fine technical lines */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="hero-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(37,99,235,0)" />
              <stop offset="50%" stopColor="rgba(37,99,235,0.7)" />
              <stop offset="100%" stopColor="rgba(37,99,235,0)" />
            </linearGradient>
          </defs>
          <line x1="0" y1="22%" x2="100%" y2="22%" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="0" y1="78%" x2="100%" y2="78%" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="18%" y1="0" x2="18%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <line x1="82%" y1="0" x2="82%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <line x1="10%" y1="38%" x2="42%" y2="38%" stroke="url(#hero-line)" strokeWidth="1" />
          <line x1="58%" y1="62%" x2="92%" y2="62%" stroke="url(#hero-line)" strokeWidth="1" />
        </svg>

        {/* floating particles / network nodes (desktop/pointer devices only to reduce mobile work) */}
        {enableParallax && (
          <div className="absolute inset-0">
            {[
              { left: '10%', top: '20%', size: 4, d: 7, delay: 0 },
              { left: '80%', top: '16%', size: 5, d: 8, delay: 1 },
              { left: '70%', top: '68%', size: 3, d: 6.5, delay: 0.6 },
              { left: '22%', top: '76%', size: 4, d: 7.5, delay: 1.4 },
              { left: '88%', top: '52%', size: 4, d: 8.5, delay: 1.8 },
              { left: '56%', top: '84%', size: 3, d: 7, delay: 1.1 },
            ].map((p, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-blue-400/80 shadow-[0_0_12px_rgba(37,99,235,0.55)]"
                style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                animate={reduceMotion ? undefined : { y: [0, -10, 0], opacity: [0.25, 0.85, 0.25] }}
                transition={{ duration: p.d, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
            <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
              <line x1="10%" y1="20%" x2="22%" y2="76%" stroke="rgba(37,99,235,0.2)" strokeWidth="1" />
              <line x1="10%" y1="20%" x2="80%" y2="16%" stroke="rgba(37,99,235,0.16)" strokeWidth="1" />
              <line x1="80%" y1="16%" x2="88%" y2="52%" stroke="rgba(37,99,235,0.18)" strokeWidth="1" />
              <line x1="88%" y1="52%" x2="70%" y2="68%" stroke="rgba(37,99,235,0.16)" strokeWidth="1" />
              <line x1="70%" y1="68%" x2="56%" y2="84%" stroke="rgba(37,99,235,0.14)" strokeWidth="1" />
              <line x1="22%" y1="76%" x2="56%" y2="84%" stroke="rgba(37,99,235,0.14)" strokeWidth="1" />
            </svg>
          </div>
        )}

        {/* subtle vignette / depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_35%_30%,rgba(255,255,255,0.04),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#09090B]/10 to-[#09090B]" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-7xl items-center px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8 lg:pb-16 lg:pt-20">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-8 xl:grid-cols-[0.92fr_1.18fr] xl:gap-12">
          <HeroContent />

          <motion.div
            style={reduceMotion || !enableParallax ? { y: visualY } : { y: visualY, rotateX: tiltRotateX, rotateY: tiltRotateY, transformStyle: 'preserve-3d' }}
            className="relative lg:pl-2"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </div>

      {/* subtle scroll indicator */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex lg:bottom-8"
        initial={reduceMotion ? false : { opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">Scroll</span>
        <span className="relative h-10 w-[1px] overflow-hidden rounded-full bg-white/10">
          <motion.span
            className="absolute left-0 top-0 h-4 w-full rounded-full"
            style={{ backgroundColor: BLUE }}
            animate={reduceMotion ? undefined : { y: [0, 18, 0], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>

      {/* transition into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--color-background)] to-transparent "
      />
    </section>
  );
};

export default Hero;
