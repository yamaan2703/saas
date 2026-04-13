'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PRODUCT_NAME } from '@/lib/saas-assets';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const init = async () => {
      const gsap = (await import('gsap')).default;
      gsap.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
      );
    };
    init();

    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/95 py-2 shadow-sm shadow-slate-200/25 backdrop-blur-xl'
          : 'bg-transparent py-2'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 lg:gap-5">
        <a href="#hero" className="shrink-0 text-lg font-semibold tracking-tight text-slate-900">
          {PRODUCT_NAME.slice(0, 3)}
          <span className="text-brand-600">{PRODUCT_NAME.slice(3)}</span>
        </a>

        <div className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-4 lg:flex xl:gap-5">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-slate-900"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-full border border-brand-600 bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-600 transition-colors duration-200 hover:border-brand-700 hover:text-brand-700"
          >
            Log in
          </a>
          <a
            href="/signup"
            className="inline-flex items-center justify-center rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-500 hover:shadow-md hover:shadow-brand-500/20 active:scale-[0.98]"
          >
            Sign up
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-slate-900 p-2 rounded-lg hover:ring-2 hover:ring-slate-200 transition-all ml-auto"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="flex max-h-[min(70vh,calc(100dvh-4rem))] flex-col gap-0 overflow-y-auto border-t border-slate-200 bg-white/95 px-5 py-4 shadow-lg backdrop-blur-xl lg:hidden">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-slate-100 py-2.5 text-base font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              {label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2 pt-2">
            <a
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="rounded-full border border-brand-600 py-2 text-center text-sm font-semibold text-brand-600 transition-colors hover:bg-brand-50"
            >
              Log in
            </a>
            <a
              href="/signup"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-brand-600 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-500"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
