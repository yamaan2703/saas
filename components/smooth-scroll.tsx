'use client';

import { useEffect } from 'react';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyFn = (...args: any[]) => any;

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let lenisInstance: { destroy: () => void } | undefined;
    let tickerFn: AnyFn | undefined;
    let gsapRef: { ticker: { add: (fn: AnyFn) => void; remove: (fn: AnyFn) => void; lagSmoothing: (v: number) => void } } | undefined;

    const init = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      gsap.registerPlugin(ScrollTrigger);
      gsapRef = gsap;

      const lenis = new Lenis({ duration: 1.2 });
      lenisInstance = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      tickerFn = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    };

    init();

    return () => {
      if (tickerFn && gsapRef) gsapRef.ticker.remove(tickerFn);
      lenisInstance?.destroy();
    };
  }, []);

  return <>{children}</>;
}
