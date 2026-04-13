'use client';

import { useEffect, useRef } from 'react';
import { LayoutDashboard, LineChart, Plug, Users } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: LayoutDashboard,
    title: 'Spin up your workspace',
    description:
      'Create teams, projects, and templates in minutes. Import from Jira, Asana, or CSV without a heavy migration.',
  },
  {
    number: '02',
    icon: Plug,
    title: 'Connect your stack',
    description:
      'Enable Slack, GitHub, Figma, and CRM via OAuth and webhooks so data stays in sync.',
  },
  {
    number: '03',
    icon: Users,
    title: 'Invite collaborators',
    description:
      'Share one backlog and timeline with permissions that match how product, design, and engineering work.',
  },
  {
    number: '04',
    icon: LineChart,
    title: 'Automate and scale',
    description:
      'Use playbooks and recurring tasks to cut busywork. Report outcomes to stakeholders in a click.',
  },
];

export function HowWeWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const gsap = (await import('gsap')).default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (cancelled) return;

      ctx = gsap.context(() => {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.process-header',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
        headerTl
          .fromTo(
            '.process-badge',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
          )
          .fromTo(
            '.process-h2',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' },
            '-=0.3'
          )
          .fromTo(
            '.process-sub',
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            '-=0.35'
          );

        gsap.fromTo(
          '.process-rail-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: '.process-steps',
              start: 'top 58%',
              end: 'bottom 42%',
              scrub: 0.5,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>('.process-card').forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden py-20"
    >
      <div className="relative mx-auto max-w-6xl p-1">
        <div className="process-header mb-14 text-center md:mb-16">
          <p className="process-badge text-sm font-semibold leading-tight tracking-tight text-[#2A8E9A]">How it works</p>
          <h2 className="process-h2 mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            From setup to scale
          </h2>
          <p className="process-sub mx-auto mt-4 max-w-4xl text-base font-normal leading-[1.75] text-slate-500 sm:text-lg md:text-xl">
            We follow a simple process to help you get started with our platform. From concept to launch, we've got you covered. Scroll to watch the path light up. Scroll to watch the path light up.
          </p>
        </div>

        <div className="process-steps relative lg:flex lg:gap-12">
          <div className="relative mb-8 hidden shrink-0 justify-center lg:flex lg:w-10">
            <div className="relative h-full min-h-[420px] w-px bg-slate-200">
              <div className="process-rail-fill absolute inset-x-0 top-0 h-full w-full origin-top scale-y-0 bg-brand-500" />
            </div>
          </div>

          <div className="process-grid flex flex-1 flex-col gap-5">
            {STEPS.map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="process-card rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-7"
              >
                <div className="flex gap-5 sm:gap-6">
                  <div className="process-card-icon flex shrink-0 flex-col items-center gap-3 sm:flex-row sm:items-start">
                    <span className="text-xs font-semibold tabular-nums text-slate-400 sm:w-7 sm:pt-1.5">
                      {number}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-brand-600">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                  </div>

                  <div className="process-card-body min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 sm:text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[0.9375rem]">
                      {description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
