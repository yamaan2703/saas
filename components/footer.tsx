import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react';
import { PRODUCT_NAME } from '@/lib/saas-assets';

const FOOTER_LINKS: Record<string, string[]> = {
  Product: ['Features', 'Integrations', 'Pricing', 'Changelog', 'Roadmap'],
  Developers: ['API docs', 'Status', 'Open source', 'Terraform', 'Webhooks'],
  Company: ['About', 'Careers', 'Press', 'Contact', 'Trust center'],
};

const SOCIAL_LINKS = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-slate-200/80 bg-slate-50 pb-10 pt-16 sm:pb-12 sm:pt-20"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.35) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-brand-500/[0.08] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="relative mb-14 overflow-hidden rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-600 via-brand-600 to-brand-800 p-8 shadow-[0_8px_32px_-8px_rgba(42,142,154,0.35),0_24px_48px_-16px_rgba(15,23,42,0.12)] sm:mb-16 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(255,255,255,0.18),transparent_55%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/10 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15"
            aria-hidden
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-100/90">
                Get started
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                Ship your next release on {PRODUCT_NAME}
              </h2>
              <p className="text-base leading-relaxed text-brand-100/95 sm:text-lg">
                Start your trial today—migrate later. No credit card required.
              </p>
            </div>
            <a
              href="mailto:sales@nexflow.io"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white px-5 py-2 text-sm font-semibold text-brand-700 shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:shadow-lg"
            >
              Talk to sales
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </div>
        </div>

        <div className="mb-14 grid gap-12 sm:grid-cols-2 lg:mb-16 lg:grid-cols-5 lg:gap-10">
          <div className="space-y-5 sm:col-span-2 lg:col-span-2">
            <div className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              {PRODUCT_NAME.slice(0, 3)}
              <span className="text-[#2A8E9A]">{PRODUCT_NAME.slice(3)}</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              The workspace where product, engineering, and go-to-market teams plan, build, and measure
              together—without tool fatigue.
            </p>
            <div className="space-y-2.5">
              <a
                href="mailto:hello@nexflow.io"
                className="group flex items-center gap-3 rounded-xl border border-transparent py-1.5 text-sm text-slate-600 transition-colors hover:border-slate-200/80 hover:bg-white hover:text-slate-900"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/[0.08] text-brand-600 ring-1 ring-brand-500/10 transition-transform group-hover:scale-105">
                  <Mail className="h-4 w-4" strokeWidth={2} />
                </span>
                hello@nexflow.io
              </a>
              <a
                href="tel:+18005550199"
                className="group flex items-center gap-3 rounded-xl border border-transparent py-1.5 text-sm text-slate-600 transition-colors hover:border-slate-200/80 hover:bg-white hover:text-slate-900"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/[0.08] text-brand-600 ring-1 ring-brand-500/10 transition-transform group-hover:scale-105">
                  <Phone className="h-4 w-4" strokeWidth={2} />
                </span>
                +1 (800) 555-0199
              </a>
              <div className="flex items-start gap-3 rounded-xl border border-transparent py-1.5 text-sm text-slate-600">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/[0.08] text-brand-600 ring-1 ring-brand-500/10">
                  <MapPin className="h-4 w-4" strokeWidth={2} />
                </span>
                <span className="pt-1.5 leading-snug">San Francisco · Remote-friendly</span>
              </div>
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group} className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#2A8E9A]">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-600 transition-colors duration-200 hover:text-brand-700"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-slate-200/80 pt-8 sm:flex-row sm:gap-4">
          <p className="text-center text-sm text-slate-500 sm:text-left">
            © {new Date().getFullYear()} {PRODUCT_NAME} Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 sm:gap-3">
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 shadow-[0_1px_4px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-brand-200/60 hover:bg-brand-500/[0.06] hover:text-brand-700"
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
