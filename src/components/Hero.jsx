import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PitchPattern from './PitchPattern';
import { prefersReducedMotion } from '../lib/motion';
import { STATS_AS_OF } from '../data/messi';

gsap.registerPlugin(ScrollTrigger);

const STRIPES = 9; // abstract albiceleste stripes, no flag, no crest

export default function Hero({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Masked kinetic headline (pattern from the base's storytelling section)
      gsap.fromTo(
        '.hero-line',
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' },
      );
      gsap.fromTo('.hero-ten', { scale: 0.6, opacity: 0, rotate: -8 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: 'expo.out', delay: 0.15 });
      gsap.fromTo('.hero-meta', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.45 });

      // Scroll: the 10 drifts and grows, stripes and pitch parallax
      gsap.to('.hero-ten', {
        yPercent: -18,
        scale: 1.15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-stripes', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-pitch', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-24 sm:items-center sm:pb-0"
    >
      {/* stripes */}
      <div className="hero-stripes pointer-events-none absolute inset-y-0 -left-[5%] flex w-[110%] -skew-x-12 opacity-[0.13]" aria-hidden="true">
        {Array.from({ length: STRIPES }).map((_, i) => (
          <div key={i} className={`h-full flex-1 ${i % 2 === 0 ? 'bg-sky' : 'bg-chalk'}`} />
        ))}
      </div>
      <PitchPattern className="hero-pitch pointer-events-none absolute inset-0 h-full w-full text-sky/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" aria-hidden="true" />

      {/* giant 10 */}
      <span
        aria-hidden="true"
        className="hero-ten display outline-sky pointer-events-none absolute -right-[4vw] top-[8vh] select-none text-[62vw] sm:top-1/2 sm:-translate-y-1/2 sm:text-[44vw] lg:text-[36rem]"
      >
        10
      </span>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8">
        <p className="hero-meta label mb-4">Fan tribute · Stats as of {STATS_AS_OF}</p>
        <h1 id="hero-title" className="display text-chalk">
          <span className="block overflow-hidden">
            <span className="hero-line block text-[18vw] text-sky sm:text-[9rem] lg:text-[11rem]">Lionel</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block text-[30vw] sm:text-[15rem] lg:text-[19rem]">Messi</span>
          </span>
        </h1>
        <p className="hero-meta mt-6 max-w-md text-base text-sky-pale sm:text-lg">
          Twenty-plus seasons of goals, trophies and moments, told with type, vectors and verified numbers.
        </p>
        <a href="#career" className="hero-meta mt-8 inline-flex items-center gap-3 font-mono text-sm uppercase tracking-[0.18em] text-chalk hover:text-sky">
          <span className="inline-block h-px w-10 bg-sky" aria-hidden="true" /> Start the telemetry
        </a>
      </div>
    </section>
  );
}
