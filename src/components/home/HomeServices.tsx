'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';

type CardDef = {
  key: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  className: string;
  size: 'large' | 'small';
  visual: ReactNode;
  spotlight?: boolean;
};

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function BentoInteractiveCard({
  card,
  index,
}: {
  card: CardDef;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      custom={index}
      variants={reveal}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={card.className}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(18,25,43,0.92),rgba(11,16,32,0.96))] p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] transition-transform duration-300 hover:-translate-y-1 sm:p-6"
      >
        {/* gradient border glow on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            padding: 1,
            background:
              'linear-gradient(130deg, rgba(37,99,235,0.55), rgba(59,130,246,0.18), rgba(37,99,235,0.12), rgba(59,130,246,0.45))',
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />
        {/* animated hover sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-60"
          style={{
            background:
              'conic-gradient(from 180deg at 50% 50%, rgba(37,99,235,0.25), rgba(59,130,246,0.2), rgba(37,99,235,0.25))',
          }}
        />

        {/* mouse-follow spotlight */}
        {card.spotlight !== false && !reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(37,99,235,0.16), rgba(59,130,246,0.06) 30%, transparent 55%)`,
            }}
          />
        )}

        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-300/90">
                {card.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {card.title}
              </h3>
            </div>
            <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors group-hover:border-blue-400/30 group-hover:text-blue-200">
              <HiOutlineArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem]">
            {card.description}
          </p>

          <div className={`mt-5 ${card.size === 'large' ? 'min-h-[220px] sm:min-h-[260px] lg:min-h-[290px]' : 'min-h-[170px] sm:min-h-[190px]'} flex-1`}>
            {card.visual}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4">
            <Link
              href={card.href}
              prefetch={false}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </Link>
            <span className="text-xs text-zinc-500">View service</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

const floatAnim = (reduce: boolean | null, delay = 0, y = 6, d = 5.5) =>
  reduce
    ? undefined
    : {
        y: [0, -y, 0],
        transition: { duration: d, delay, repeat: Infinity, ease: 'easeInOut' as const },
      };

function BrowserMockupVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-full w-full">
      <motion.div animate={floatAnim(reduce, 0, 5, 6)} className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-2xl">
        <div className="relative z-10 flex shrink-0 items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-blue-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 flex-1 truncate rounded-md bg-black/30 px-2 py-1 text-[10px] text-zinc-400">jayshrishyamtransport.online</span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src="/images/projects/new/jayshrishyam-transport.png"
            alt="Jay Shri Shyam Transport business website homepage designed by Weblign"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 58vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A1020]/60 to-transparent" />
        </div>
      </motion.div>
      <div className="pointer-events-none absolute -right-3 -bottom-3 h-24 w-24 rounded-full bg-blue-400/20 blur-2xl" />
    </div>
  );
}

function EcommerceVisual() {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={floatAnim(reduce, 0, 4, 6)} className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-2xl">
      <Image
        src="/images/projects/new/ecommerce-demo.png"
        alt="E-commerce website homepage with online store product listings"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A1020]/60 to-transparent" />
    </motion.div>
  );
}

function CrmDashboardVisual() {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={floatAnim(reduce, 0, 4, 6)} className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-2xl">
      <Image
        src="/images/projects/new/weblign-crm.png"
        alt="Weblign CRM dashboard showing business pipeline, leads and customer records"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A1020]/60 to-transparent" />
      <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium text-zinc-100 backdrop-blur-sm">
        crm.weblign.in
      </span>
    </motion.div>
  );
}

function PhoneMock({
  className,
  delay = 0,
  reduce,
  src,
  alt,
}: {
  className?: string;
  delay?: number;
  reduce: boolean | null;
  src: string;
  alt: string;
}) {
  return (
    <motion.div
      animate={floatAnim(reduce, delay, 5, 5.8)}
      className={`relative aspect-[9/19] w-28 rounded-[1.6rem] border border-white/15 bg-[#0A1020] p-2 shadow-2xl sm:w-32 ${className || ''}`}
    >
      <div className="relative z-10 mx-auto mb-2 h-1.5 w-12 shrink-0 rounded-full bg-white/15" />
      <div className="relative h-[calc(100%-18px)] overflow-hidden rounded-[1.1rem] border border-white/10">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="128px"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0A1020]/50 to-transparent" />
      </div>
    </motion.div>
  );
}

function MobileAppsVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative flex h-full items-end justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_55%),#0A1020] p-4">
      <PhoneMock className="translate-y-3 opacity-70" delay={0.2} reduce={reduce} src="/images/hero/mobile-app-1.jpg" alt="Mobile application screen preview on a smartphone" />
      <PhoneMock className="-translate-y-1 z-10 scale-[1.02]" delay={0} reduce={reduce} src="/images/hero/mobile-app-2.jpg" alt="Mobile app interface designed for on-the-go business use" />
      <PhoneMock className="translate-y-4 opacity-70" delay={0.45} reduce={reduce} src="/images/hero/mobile-app-3.jpg" alt="Smartphone showing a mobile application user interface" />
      <motion.div animate={floatAnim(reduce, 0.8, 4, 5)} className="absolute left-3 top-4 rounded-lg border border-white/10 bg-[#0D1528]/95 px-2.5 py-2 text-[10px] text-zinc-300 shadow-lg">
        iOS & Android
      </motion.div>
    </div>
  );
}

function AutomationVisual() {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={floatAnim(reduce, 0, 4, 6)} className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-2xl">
      <Image
        src="/images/capabilities/business-automation.jpg"
        alt="Business automation workspace with AI-assisted workflow systems"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1020]/75 via-transparent to-[#0A1020]/20" />
      <div className="absolute bottom-3 left-3 rounded-xl border border-blue-400/20 bg-[#0D1528]/90 px-3 py-2 shadow-lg backdrop-blur-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-200">AI workflow</p>
        <p className="mt-0.5 text-[11px] text-zinc-200">Route · qualify · notify</p>
      </div>
    </motion.div>
  );
}

function CustomSoftwareVisual() {
  const reduce = useReducedMotion();
  return (
    <motion.div animate={floatAnim(reduce, 0, 4, 6)} className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A1020] shadow-2xl">
      <Image
        src="/images/hero/hero-code.jpg"
        alt="Custom software code being developed for a business platform"
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1020]/75 via-transparent to-[#0A1020]/20" />
      <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-medium text-zinc-100 backdrop-blur-sm">
        Purpose-built modules & integrations
      </span>
    </motion.div>
  );
}

const cards: CardDef[] = [
  {
    key: 'web',
    eyebrow: 'Web Development',
    title: 'WEB DEVELOPMENT',
    description: 'High-performance websites and digital experiences.',
    href: '/services/web-development',
    size: 'large',
    spotlight: true,
    className: 'md:col-span-6 lg:col-span-7 lg:row-span-1',
    visual: <BrowserMockupVisual />,
  },
  {
    key: 'crm',
    eyebrow: 'CRM & Dashboards',
    title: 'CRM & DASHBOARDS',
    description: 'Centralize operations, customers and business intelligence.',
    href: '/services/crm-dashboards',
    size: 'large',
    spotlight: true,
    className: 'md:col-span-6 lg:col-span-5 lg:row-span-2',
    visual: <CrmDashboardVisual />,
  },
  {
    key: 'ecommerce',
    eyebrow: 'E-commerce',
    title: 'E-COMMERCE',
    description: 'Scalable online shopping experiences built for your business.',
    href: '/services/ecommerce',
    size: 'small',
    spotlight: true,
    className: 'md:col-span-3 lg:col-span-4',
    visual: <EcommerceVisual />,
  },
  {
    key: 'mobile',
    eyebrow: 'Mobile Applications',
    title: 'MOBILE APPLICATIONS',
    description: 'Intuitive mobile experiences for Android and iOS.',
    href: '/services/mobile-development',
    size: 'small',
    spotlight: true,
    className: 'md:col-span-3 lg:col-span-3',
    visual: <MobileAppsVisual />,
  },
  {
    key: 'ai',
    eyebrow: 'AI & Automation',
    title: 'AI & AUTOMATION',
    description: 'Reduce repetitive tasks with intelligent business workflows.',
    href: '/services/ai-automation',
    size: 'small',
    spotlight: true,
    className: 'md:col-span-3 lg:col-span-4',
    visual: <AutomationVisual />,
  },
  {
    key: 'custom',
    eyebrow: 'Custom Software',
    title: 'CUSTOM SOFTWARE',
    description: 'Purpose-built software for unique business requirements.',
    href: '/services/custom-software',
    size: 'small',
    spotlight: true,
    className: 'md:col-span-3 lg:col-span-5',
    visual: <CustomSoftwareVisual />,
  },
];

const HomeServices = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-[#070A12] py-20 sm:py-24 lg:py-28"
    >
      {/* background accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-10%] h-[360px] w-[520px] rounded-full bg-blue-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.14) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 80%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300/90">Capabilities</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.05]">
            Everything Your Business Needs to Go Digital.
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-300 sm:text-lg">
            From your first digital presence to complex business systems, we engineer solutions around the way you work.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-6 md:auto-rows-[minmax(220px,auto)] lg:mt-14 lg:grid-cols-12">
          {cards.map((card, index) => (
            <BentoInteractiveCard key={card.key} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
