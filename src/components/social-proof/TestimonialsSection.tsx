'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  HiOutlineChatBubbleLeftRight,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineStar,
} from 'react-icons/hi2';
import { visibleTestimonials, type Testimonial } from '@/data/testimonials';

function Stars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="inline-flex items-center gap-0.5 text-primary"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <HiOutlineStar
          key={index}
          className={`h-4 w-4 ${index < Math.round(rating) ? 'fill-current' : 'text-zinc-200'}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  const initials = item.name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <figure className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7">
      {item.photo ? (
        <Image
          src={item.photo}
          alt={`Photo of ${item.name}`}
          width={48}
          height={48}
          className="h-12 w-12 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
        >
          {initials}
        </span>
      )}

      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-zinc-700 sm:text-base">
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      <figcaption className="mt-5 border-t border-zinc-100 pt-5">
        <p className="text-sm font-semibold text-zinc-950 sm:text-base">{item.name}</p>
        <p className="mt-0.5 text-xs text-zinc-500 sm:text-sm">
          {item.role}
          {item.role && item.company ? ' · ' : ''}
          {item.company}
        </p>
        {typeof item.rating === 'number' ? (
          <div className="mt-2">
            <Stars rating={item.rating} />
          </div>
        ) : null}
        {item.projectSlug ? (
          <Link
            href="/portfolio"
            className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View related project
          </Link>
        ) : null}
      </figcaption>
    </figure>
  );
}

/** Cards on desktop; a simple, accessible one-card carousel on mobile. */
const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const total = visibleTestimonials.length;

  if (total === 0) return null;

  const go = (direction: -1 | 1) => {
    setActive((current) => (current + direction + total) % total);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-zinc-50/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/[0.04] px-4 py-1.5 text-sm font-medium text-primary">
            <HiOutlineChatBubbleLeftRight className="h-4 w-4" aria-hidden="true" />
            Client feedback
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl"
          >
            What clients say about working with us
          </h2>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          className="mx-auto mt-12 max-w-6xl"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTestimonials.map((item, index) => (
              <li
                key={item.id}
                className={index === active ? 'block' : 'hidden sm:block'}
              >
                <TestimonialCard item={item} />
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-center gap-4 sm:hidden">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-primary/30 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <span aria-live="polite" className="text-sm text-zinc-600">
              {active + 1} of {total}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-primary/30 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
