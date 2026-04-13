'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    name: 'Priya Natarajan',
    role: 'VP Engineering, Northbeam',
    content:
      'We replaced three tools with NexFlow. Cycle time dropped and our eng managers finally have one place to see risk before it hits customers.',
    rating: 5,
    initials: 'PN',
  },
  {
    name: 'Jordan Ellis',
    role: 'Head of Product, Relay CRM',
    content:
      'The doc and backlog link model is what we always wanted. Onboarding took an afternoon; adoption was obvious within two sprints.',
    rating: 5,
    initials: 'JE',
  },
  {
    name: 'Sam Okonkwo',
    role: 'CTO, LedgerStack',
    content:
      'SSO, audit logs, and regional hosting checked every box for our enterprise deal. Their API let us embed status into our own admin app.',
    rating: 5,
    initials: 'SO',
  },
  {
    name: 'Mia Torres',
    role: 'Director of PMO, Brightline Health',
    content:
      'Executives stopped asking for screenshots of Jira. NexFlow portfolios give us a live narrative we can filter by squad or objective.',
    rating: 5,
    initials: 'MT',
  },
  {
    name: 'Chris Weber',
    role: 'Lead PM, Atlas Robotics',
    content:
      'Automations from GitHub and Linear mean nobody manually updates status. It saved us roughly six hours a week per team.',
    rating: 5,
    initials: 'CW',
  },
  {
    name: 'Yuki Tanaka',
    role: 'COO, Kite Payments',
    content:
      'We run finance and product reviews off the same workspace. Permissions are tight enough for SOC 2 and simple enough that no one rebels.',
    rating: 5,
    initials: 'YT',
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.testimonials-badge',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.testimonials-header', start: 'top 86%' },
        }
      );
      gsap.fromTo(
        '.testimonials-h2',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.testimonials-header', start: 'top 84%' },
        }
      );
      gsap.fromTo(
        '.testimonials-sub',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.testimonials-header', start: 'top 82%' },
        }
      );
      gsap.fromTo(
        '.testimonial-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.testimonials-grid', start: 'top 82%' },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand-500/[0.08] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <header className="testimonials-header mb-12 text-left sm:mb-14">
          <span className="testimonials-badge inline-flex w-fit items-center text-sm font-semibold leading-tight tracking-tight text-[#2A8E9A]">
            Customer stories
          </span>
          <h2 className="testimonials-h2 mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Loved by product, eng, and ops leaders
          </h2>
          <p className="testimonials-sub mt-4 max-w-2xl text-base font-normal leading-relaxed text-slate-500 sm:text-lg">
            Teams from fast-growing startups to regulated enterprises run their operating rhythm on NexFlow.
          </p>
        </header>

        <div className="testimonials-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map(({ name, role, content, rating, initials }) => (
            <article
              key={name}
              className="testimonial-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.04),0_16px_32px_-12px_rgba(15,23,42,0.1)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-inset after:ring-white/60 hover:-translate-y-1 hover:border-brand-200/50 hover:shadow-[0_8px_24px_-4px_rgba(42,142,154,0.1),0_24px_48px_-16px_rgba(15,23,42,0.12)] sm:p-6"
            >
              <div className="relative z-10 flex flex-1 flex-col">
                <Quote
                  className="mb-3 h-6 w-6 shrink-0 text-brand-500/25 transition-colors duration-300 group-hover:text-brand-500/40"
                  strokeWidth={1.5}
                />

                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-brand-400/90 text-brand-400"
                      aria-hidden
                    />
                  ))}
                </div>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[0.9375rem]">
                  &ldquo;{content}&rdquo;
                </p>

                <div className="mt-auto flex items-center gap-3 border-t border-slate-200/80 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500/[0.1] text-xs font-bold text-brand-700 ring-1 ring-brand-500/15">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-slate-900">{name}</div>
                    <div className="truncate text-xs text-slate-500">{role}</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
