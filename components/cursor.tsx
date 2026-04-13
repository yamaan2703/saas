'use client';

import { useEffect, useRef } from 'react';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId: number;
    let gsapRef: typeof import('gsap').default | undefined;

    const init = async () => {
      const gsap = (await import('gsap')).default;
      gsapRef = gsap;

      document.body.style.cursor = 'none';
      dot.style.opacity = '1';
      ring.style.opacity = '1';

      const onMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'none' });
      };

      const tick = () => {
        ringX += (mouseX - ringX) * 0.1;
        ringY += (mouseY - ringY) * 0.1;
        gsap.set(ring, { x: ringX, y: ringY });
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      const onEnter = () => {
        gsap.to(ring, { scale: 2.2, borderColor: 'rgba(42,142,154,0.75)', duration: 0.3, ease: 'power2.out' });
        gsap.to(dot, { scale: 0.3, duration: 0.3, ease: 'power2.out' });
      };

      const onLeave = () => {
        gsap.to(ring, { scale: 1, borderColor: 'rgba(42,142,154,0.55)', duration: 0.3, ease: 'power2.out' });
        gsap.to(dot, { scale: 1, duration: 0.3, ease: 'power2.out' });
      };

      window.addEventListener('mousemove', onMove);

      const attachHovers = () => {
        const targets = document.querySelectorAll('a, button, [data-cursor]');
        targets.forEach((el) => {
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
        });
      };

      // Attach now and re-attach after hydration completes
      attachHovers();
      const observer = new MutationObserver(attachHovers);
      observer.observe(document.body, { childList: true, subtree: true });

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('mousemove', onMove);
        observer.disconnect();
        document.body.style.cursor = '';
      };
    };

    let cleanup: (() => void) | undefined;
    init().then((fn) => { cleanup = fn; });

    return () => {
      cancelAnimationFrame(rafId);
      cleanup?.();
      if (gsapRef) {
        gsapRef.set(dot, { clearProps: 'all' });
        gsapRef.set(ring, { clearProps: 'all' });
      }
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none opacity-0"
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#2A8E9A',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none opacity-0"
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '1.5px solid rgba(42,142,154,0.45)',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
