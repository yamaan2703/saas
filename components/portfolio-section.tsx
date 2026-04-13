'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCT_NAME, SAAS_IMAGES } from '@/lib/saas-assets';

gsap.registerPlugin(ScrollTrigger);

interface FeatureItem {
  title: string;
  category: string;
  description: string;
  tags: string[];
  imageSrc: string;
  imageAlt: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: 'Unified project & doc graph',
    category: 'Core workspace',
    description:
      'Link PRDs, designs, and epics in one graph. Search and AI surface the right context before standup.',
    tags: ['PRDs', 'Backlog', 'AI search'],
    imageSrc: SAAS_IMAGES.featureAnalytics,
    imageAlt: 'Analytics dashboard with charts and KPI widgets',
  },
  {
    title: 'Real-time collaboration',
    category: 'Teams',
    description:
      'Presence, comments, and @mentions across docs and boards—with permissions and guest access.',
    tags: ['Roles', 'Guests', 'Activity'],
    imageSrc: SAAS_IMAGES.featureCollaboration,
    imageAlt: 'Team collaboration around a laptop',
  },
  {
    title: 'Workflow automation',
    category: 'Automation',
    description:
      'Trigger updates from Git, CRM, or support. No-code rules and API keep stakeholders in sync.',
    tags: ['Webhooks', 'Playbooks', 'API'],
    imageSrc: SAAS_IMAGES.featureAutomation,
    imageAlt: 'Developers working together',
  },
  {
    title: 'Enterprise-grade security',
    category: 'Trust',
    description:
      'SOC 2 Type II, SSO, SCIM, and regional residency. MFA and audit logs in one place.',
    tags: ['SOC 2', 'SSO', 'Audit logs'],
    imageSrc: SAAS_IMAGES.featureSecurity,
    imageAlt: 'Secure authentication concept',
  },
  {
    title: 'Mobile & offline',
    category: 'Everywhere',
    description:
      'PWA with offline boards and push notifications. Stay aligned without a laptop.',
    tags: ['PWA', 'Push', 'Offline'],
    imageSrc: SAAS_IMAGES.featureMobile,
    imageAlt: 'Smartphone product app',
  },
  {
    title: 'Developer platform',
    category: 'Extensibility',
    description:
      'GraphQL API, CLI, and Terraform. Build on top of NexFlow on your timeline.',
    tags: ['GraphQL', 'CLI', 'Terraform'],
    imageSrc: SAAS_IMAGES.featureApi,
    imageAlt: 'Code on a laptop',
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${getScrollAmount() + 900}`,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(track, {
            x: () => -getScrollAmount(),
            ease: 'none',
          });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          })
          .to('.portfolio-first-split', { xPercent: -8, ease: 'none' }, 0)
          .to('.portfolio-mid-split', { xPercent: -5, ease: 'none' }, 0)
          .to('.portfolio-last-split', { xPercent: -3, ease: 'none' }, 0);
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo(
          '.portfolio-badge',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.portfolio-mobile-intro', start: 'top 88%' },
          }
        );
        gsap.fromTo(
          '.portfolio-headline-mobile',
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.portfolio-mobile-intro', start: 'top 86%' },
          }
        );
        gsap.fromTo(
          '.portfolio-sub-mobile',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.portfolio-sub-mobile', start: 'top 90%' },
          }
        );
        gsap.fromTo(
          '.portfolio-slide-card',
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.portfolio-mobile-stack', start: 'top 82%' },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      id="features"
      className="portfolio-horizontal relative lg:flex lg:h-[100dvh] lg:min-h-[100dvh] lg:flex-col lg:items-start lg:justify-center"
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
        className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 -translate-y-1/2 rounded-full bg-brand-500/[0.08] blur-3xl"
        aria-hidden
      />

      {/* Desktop: horizontal track */}
      <div
        ref={trackRef}
        className="features-track portfolio-mobile-stack relative flex w-full flex-col gap-10 pb-20 pt-20 lg:w-max lg:flex-row lg:items-center lg:gap-4 lg:py-0 lg:pl-8 lg:pr-24"
      >
        <div className="portfolio-intro flex w-full shrink-0 flex-col justify-center overflow-visible px-6 sm:px-8 lg:box-border lg:w-screen lg:max-w-none lg:justify-center lg:pl-14 lg:pr-10 xl:pl-20 xl:pr-14">
          <div className="portfolio-mobile-intro lg:contents">
            <span className="portfolio-badge inline-flex w-fit items-center text-sm font-semibold leading-tight tracking-tight text-[#2A8E9A]">
              Our Portfolio
            </span>

            <h2 className="portfolio-headline-mobile mt-3 flex flex-col gap-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:mt-5 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-4 lg:text-6xl xl:text-7xl">
              <span className="portfolio-first-split inline-block">Everything you need</span>
              <span className="portfolio-mid-split inline-block text-[#2A8E9A]">
                to run product
              </span>
              <span className="portfolio-last-split inline-block">in one stack</span>
            </h2>

            <p className="portfolio-sub-mobile mt-5 max-w-lg text-base leading-relaxed text-slate-600 lg:mt-6 lg:max-w-4xl lg:text-lg">
              We've worked with some of the best companies in the world to help them build their products. We've worked with some of the best companies in the world to help them build their products.
            </p>
          </div>
        </div>

        {FEATURES.map((item) => (
          <article
            key={item.title}
            className="portfolio-slide-card portfolio-card group relative mx-auto flex w-[min(100%,380px)] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04),0_16px_32px_-12px_rgba(15,23,42,0.1)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-inset after:ring-white/60 hover:-translate-y-1 hover:border-brand-200/50 hover:shadow-[0_8px_24px_-4px_rgba(42,142,154,0.12),0_24px_48px_-16px_rgba(15,23,42,0.14)] sm:mx-6 lg:mx-0 lg:mt-12 lg:w-[min(34vw,380px)] xl:w-[min(32vw,420px)]"
          >
            <div className="relative z-10 mx-3 mt-3 aspect-video shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/[0.04]">
              <Image
                src={item.imageSrc}
                alt={item.imageAlt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                sizes="(max-width: 1023px) 380px, 34vw"
                onLoadingComplete={() => ScrollTrigger.refresh()}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-slate-900/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
              <div
                className="pointer-events-none absolute inset-0 translate-x-[-120%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition duration-700 ease-out group-hover:translate-x-[120%] group-hover:opacity-100"
                aria-hidden
              />
            </div>
            <div className="relative z-10 flex flex-1 flex-col px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4">
              <span className="inline-flex w-fit items-center rounded-md bg-brand-500/[0.08] px-2 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-brand-700 ring-1 ring-brand-500/15 sm:text-[0.6875rem]">
                {item.category}
              </span>
              <h3 className="mt-2.5 text-[1.0625rem] font-semibold leading-snug tracking-tight text-slate-900 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200/70 bg-slate-50/90 px-2 py-1 text-[0.6875rem] font-medium text-slate-600 backdrop-blur-sm transition-colors duration-300 group-hover:border-slate-200 group-hover:bg-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
