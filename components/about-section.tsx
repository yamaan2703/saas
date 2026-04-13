'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_COPY =
  'Our SaaS platform is built to empower modern product teams to plan, build, and launch with confidence. It provides a centralized workspace where ideas evolve into structured workflows and successful releases. Teams can collaborate in real-time, ensuring alignment across every stage of development. With intuitive tools and a clean interface, managing projects becomes faster and more efficient. The platform simplifies task management, progress tracking, and team communication in one place. It helps reduce complexity and eliminates the need for multiple disconnected tools. Designed for scalability, it grows with your team and adapts to your workflow. Whether you\'re a startup or an enterprise, it streamlines operations and boosts productivity. Secure, reliable, and easy to use, it ensures your data and processes stay organized. From concept to launch, it’s the complete solution for building better products, together.';

/** Hero-aligned: slate-400 → slate-900 (same family as hero headlines / body) */
const WORD_DIM = '#94a3b8';
const WORD_BRIGHT = '#0f172a';

function AboutWordSplit({ text }: { text: string }) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.map((word, i) => (
    <span key={`${i}-${word}`} className="about-word inline-block [will-change:color]">
      {word}
      {i < words.length - 1 ? '\u00A0' : ''}
    </span>
  ));
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // useGSAP(
  //   () => {
  //     gsap.set('.about-word', { color: WORD_DIM });

  //     gsap.to('.about-word', {
  //       color: WORD_BRIGHT,
  //       ease: 'none',
  //       stagger: {
  //         each: 0.045,
  //         from: 'start',
  //       },
  //       scrollTrigger: {
  //         trigger: '.about-scroll-track',
  //         start: 'top 70%',
  //         end: '+=130%',
  //         scrub: 0.85,
  //       },
  //     });
  //   },
  //   { scope: sectionRef, dependencies: [] }
  // );

  useGSAP(
    () => {
      const words = gsap.utils.toArray('.about-word');

      gsap.set(words, {
        color: WORD_DIM,
        opacity: 0.2,
        y: 20,
        filter: 'blur(6px)',
      });

      gsap.to(words, {
        color: WORD_BRIGHT,
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        ease: 'power2.out',
        stagger: {
          each: 0.035,
          from: 'start',
        },
        scrollTrigger: {
          trigger: '.about-scroll-track',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );
  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-slate-50 py-20 h-screen"
    >
      <div className="about-scroll-track relative mx-auto max-w-6xl p-1 space-y-3">
        <h1 className="text-start  text-sm font-semibold leading-tight tracking-tight text-[#2A8E9A]">
          About Us
        </h1>
        <h2 className="text-start text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl"> Who We Are </h2>
        <p className="about-scroll-body text-start text-base font-normal leading-[1.75] text-slate-500 sm:text-lg md:text-xl">
          <AboutWordSplit text={ABOUT_COPY} />
        </p>
      </div>
    </section>
  );
}
