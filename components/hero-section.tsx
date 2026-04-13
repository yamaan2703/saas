'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { PRODUCT_NAME, SAAS_IMAGES } from '@/lib/saas-assets';

interface FeatureCardConfig {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  variant: 'left' | 'center' | 'right';
}

const FEATURE_CARDS: FeatureCardConfig[] = [
  {
    title: 'Seamless team collaboration',
    description: 'Coordinate tasks and communicate with your team in one shared space.',
    imageSrc: SAAS_IMAGES.featureCollaboration,
    imageAlt: 'Team collaboration interface',
    variant: 'left',
  },
  {
    title: `All-in-one ${PRODUCT_NAME}`,
    description: 'Roadmaps, docs, and delivery tools combined into one simple workspace.',
    imageSrc: SAAS_IMAGES.heroProduct,
    imageAlt: 'Product workspace overview',
    variant: 'center',
  },
  {
    title: 'Secure workflows & access',
    description: 'Permissions, audit trails, and enterprise-ready controls built in.',
    imageSrc: SAAS_IMAGES.featureSecurity,
    imageAlt: 'Security and compliance',
    variant: 'right',
  },
];

function getCardTransformClasses(variant: FeatureCardConfig['variant']): string {
  if (variant === 'left') {
    return 'max-md:[transform:none] md:origin-right md:[transform:perspective(1100px)_rotateY(-10deg)_scale(1)] md:[transform-style:preserve-3d]';
  }
  if (variant === 'right') {
    return 'max-md:[transform:none] md:origin-left md:[transform:perspective(1100px)_rotateY(10deg)_scale(1)] md:[transform-style:preserve-3d]';
  }
  return 'max-md:[transform:none] md:relative md:z-20 md:[transform:perspective(1100px)_rotateY(0deg)_scale(1)_translateZ(0)] md:[transform-style:preserve-3d]';
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const gsap = (await import('gsap')).default;
      if (cancelled || !el) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.hero-plan-head > *',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, delay: 0.1 }
        )
          .fromTo(
            '.hero-plan-card',
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
            '-=0.35'
          );
      }, el);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden bg-white pt-24 pb-20 sm:pb-24 lg:pt-28 lg:pb-28"
    >
      {/* Soft radial glow (reference) */}
      <div
        className="pointer-events-none absolute left-1/2 top-[26%] h-[min(88vw,680px)] w-[min(115vw,880px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_72%_52%_at_50%_42%,rgba(148,163,184,0.22),transparent_68%)] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[52%] h-[400px] w-[min(100%,640px)] -translate-x-1/2 rounded-full bg-brand-500/[0.06] blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Centered copy */}
        <div className="hero-plan-head mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900 opacity-0 sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Simplify product delivery with a smarter{' '}
            <span className="font-bold text-[#2A8E9A]">Workspace</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-500 opacity-0 sm:text-lg md:mt-6">
            Take control of roadmaps, docs, and shipping with intuitive tools for planning,
            collaboration, and real-time updates—so your team moves faster with less friction.
          </p>
          <div className="mt-8 flex justify-center opacity-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-[#2A8E9A] px-8 py-2 text-sm font-semibold text-white shadow transition-transform hover:scale-[1.02] hover:bg-black active:scale-[0.99] sm:px-10 sm:py-3"
            >
              Start planning today
            </a>
          </div>
        </div>

        {/* 3D fan cards */}
        <div className="relative mx-auto mt-14 max-w-5xl md:mt-20 lg:mt-24">
          <div className="flex flex-col items-center gap-4 md:mt-2 md:flex-row md:items-stretch md:justify-center md:px-1 md:[perspective:1200px] lg:px-2">
            {FEATURE_CARDS.map((card) => {
              const isCenter = card.variant === 'center';
              const orderClass =
                card.variant === 'left'
                  ? 'order-2 md:order-1'
                  : card.variant === 'center'
                    ? 'order-1 md:order-2'
                    : 'order-3';

              return (
                <article
                  key={card.title}
                  className={`hero-plan-card flex w-full max-w-[340px] flex-col opacity-0 ${orderClass} ${getCardTransformClasses(card.variant)} md:max-w-none md:min-h-0 md:flex-1 md:basis-0`}
                >
                  <div className="flex h-full min-h-[380px] flex-col rounded-xl bg-white p-3 shadow-xl sm:min-h-[400px] md:min-h-[440px]">
                    <h2 className="text-left text-sm font-semibold text-gray-900 sm:text-[1.05rem]">
                      {card.title}
                    </h2>
                    <p className="text-left text-xs leading-snug text-gray-500">
                      {card.description}
                    </p>
                    <div
                      className={`relative mt-4 min-h-0 w-full flex-1 rounded-xl ${
                        card.variant !== 'center'
                          ? 'shadow-[0_14px_36px_-10px_rgba(15,23,42,0.2),0_4px_16px_-4px_rgba(15,23,42,0.1)] ring-1 ring-slate-200/70'
                          : ''
                      }`}
                    >
                      <div className="absolute inset-0 overflow-hidden rounded-xl">
                        <Image
                          src={card.imageSrc}
                          alt={card.imageAlt}
                          fill
                          className="object-cover object-top"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          priority={isCenter}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
