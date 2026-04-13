'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. Every workspace starts with a 14-day trial of our Business plan—no credit card required. When you are ready, pick the tier that matches your seat count and compliance needs.',
  },
  {
    question: 'How does pricing work?',
    answer:
      'We charge per active member per month with annual discounts. Enterprise plans add SSO, SCIM, dedicated success, and custom data residency. Volume pricing kicks in above five hundred seats.',
  },
  {
    question: 'Can we import from Jira, Asana, or Notion?',
    answer:
      'Absolutely. Guided importers map projects, issues, and docs in a few clicks. Our team can join a working session for complex migrations at no extra cost on Business and above.',
  },
  {
    question: 'What security certifications do you have?',
    answer:
      'NexFlow is SOC 2 Type II audited, supports SAML SSO and SCIM, encrypts data in transit and at rest, and offers optional EU or US data residency. Penetration tests run quarterly.',
  },

];

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.faq-badge',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.faq-header', start: 'top 86%' },
        }
      );
      gsap.fromTo(
        '.faq-h2',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.faq-header', start: 'top 84%' },
        }
      );
      gsap.fromTo(
        '.faq-sub',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.faq-header', start: 'top 82%' },
        }
      );
      gsap.fromTo(
        '.faq-item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
        }
      );
      gsap.fromTo(
        '.faq-cta',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.faq-cta', start: 'top 90%' },
        }
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      id="faq"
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
        className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-brand-500/[0.07] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="faq-header mb-10 text-left sm:mb-12 lg:mb-14">
          <span className="faq-badge inline-flex w-fit items-center text-sm font-semibold leading-tight tracking-tight text-[#2A8E9A]">
            FAQ
          </span>
          <h2 className="faq-h2 mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Questions, answered
          </h2>
          <p className="faq-sub mt-4 max-w-2xl text-base font-normal leading-relaxed text-slate-500 sm:text-lg">
            Billing, security, migrations, and rollout—everything buyers ask before they standardize on
            NexFlow.
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-start lg:gap-12 xl:gap-16">
          <div className="faq-list space-y-3 sm:space-y-4">
            <Accordion type="single" collapsible className="w-full space-y-3 sm:space-y-4">
              {FAQS.map(({ question, answer }, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="faq-item border-0 data-[state=open]:[&>.faq-card]:border-brand-200/60 data-[state=open]:[&>.faq-card]:shadow-[0_8px_24px_-4px_rgba(42,142,154,0.1),0_20px_40px_-14px_rgba(15,23,42,0.12)]"
                >
                  <div className="faq-card relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.04),0_12px_28px_-10px_rgba(15,23,42,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:ring-1 after:ring-inset after:ring-white/60 hover:border-brand-200/40">
                    <AccordionTrigger className="px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:no-underline sm:px-6 sm:py-5 sm:text-base [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0 [&>svg]:text-slate-400 [&>svg]:transition-colors [&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg]:text-brand-600">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="px-5 pb-5 pt-0 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[0.9375rem]">
                        {answer}
                      </p>
                    </AccordionContent>
                  </div>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <aside className="faq-cta relative mt-10 lg:sticky lg:top-28 lg:mt-0">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_8px_rgba(15,23,42,0.04),0_16px_32px_-12px_rgba(15,23,42,0.1)] sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
                Next step
              </p>
              <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-slate-900 sm:text-xl">
                Ready to talk to the team?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                We’ll help with rollout, security reviews, and migration planning—no pressure.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 py-3 text-sm font-semibold text-slate-900 transition-all duration-300 hover:border-brand-200/60 hover:bg-white hover:text-brand-700 hover:shadow-md sm:w-auto sm:px-6"
              >
                Contact the team
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
