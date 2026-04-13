'use client';

import { useEffect, useRef } from 'react';

const ITEMS = [
  'Slack', '✦', 'GitHub', '✦', 'Notion', '✦', 'Figma', '✦',
  'Jira', '✦', 'Salesforce', '✦', 'Google Workspace', '✦', 'Okta', '✦',
  'Linear', '✦', 'HubSpot', '✦', 'Stripe', '✦', 'Microsoft 365', '✦',
];

export function MarqueeStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      const gsap = (await import('gsap')).default;
      if (!containerRef.current) return;

      gsap.to('.marquee-track', {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });
    };
    init();
  }, []);

  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      ref={containerRef}
      id="integrations"
      className="relative py-5 overflow-hidden border-y border-slate-200/80 bg-white scroll-mt-20"
    >
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 z-10 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 z-10 bg-gradient-to-l from-white to-transparent" />

      <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 pr-4 flex-shrink-0">
          Works with your stack
        </span>
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`text-sm font-medium flex-shrink-0 select-none ${
              item === '✦' ? 'text-brand-500' : 'text-slate-500 hover:text-slate-700 transition-colors duration-200'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
