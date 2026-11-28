import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PitchPattern from './PitchPattern';
import Ball3D from './Ball3D';
import { prefersReducedMotion } from '../lib/motion';
import { STATS_AS_OF } from '../data/messi';
import { photo } from '../data/photos';

const HERO_PHOTO = photo('hero');

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Entrance: masked kinetic headline (pattern from the base's storytelling section)
      gsap.fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' });
      gsap.fromTo('.hero-ten', { scale: 0.6, opacity: 0, rotate: -8 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: 'expo.out', delay: 0.15 });
      gsap.fromTo('.hero-ball', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.25 });
      gsap.fromTo('.hero-meta', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.45 });

      // Pinned hero: the next section slides over it (pinSpacing false).
      ScrollTrigger.create({ trigger: root.current, start: 'top top', end: 'bottom top', pin: true, pinSpacing: false });

      // Giant type reacts to scroll: MESSI grows and slides, LIONEL slides the other way.
      const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-messi', { scale: 1.35, xPercent: 12, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-lionel', { xPercent: -25, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-ten', { yPercent: -20, scale: 1.2, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-dim', { opacity: 0.85, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-pitch', { yPercent: 12, ease: 'none', scrollTrigger: scrub });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex h-[100svh] min-h-[38rem] items-end overflow-hidden pb-14 pt-24 sm:items-center sm:pb-0"
    >
      {/* blaugrana glows + faint vertical stripes motif (no crest) */}
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="stripes-blaugrana pointer-events-none absolute inset-y-0 right-0 w-full opacity-[0.07] [--stripe:56px] sm:w-1/2" aria-hidden="true" />
      <PitchPattern className="hero-pitch pointer-events-none absolute inset-0 h-full w-full text-blau-light/15" />

      {/* giant 10 + 3D ball */}
      <span
        aria-hidden="true"
        className="hero-ten display outline-grana pointer-events-none absolute -right-[6vw] top-[6vh] select-none text-[64vw] opacity-60 sm:top-1/2 sm:-translate-y-1/2 sm:text-[42vw] lg:text-[34rem]"
      >
        10
      </span>
      {HERO_PHOTO ? (
        // Optional cutout (public/photos/messi-hero.png). It takes the 3D ball's place.
        <img
          src={HERO_PHOTO}
          alt="Lionel Messi"
          fetchPriority="high"
          decoding="async"
          width="1200"
          height="1500"
          className="hero-ball pointer-events-none absolute bottom-0 right-0 h-[58svh] w-auto max-w-none object-contain object-bottom sm:right-[4vw] sm:h-[88svh]"
        />
      ) : (
        <Ball3D className="hero-ball absolute right-[2vw] top-[9vh] h-[44vw] w-[44vw] sm:right-[6vw] sm:top-1/2 sm:h-[30vw] sm:max-h-[26rem] sm:w-[30vw] sm:max-w-[26rem] sm:-translate-y-1/2" />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-8">
        <p className="hero-meta label mb-4">Fan tribute · Stats as of {STATS_AS_OF}</p>
        <h1 id="hero-title" className="display text-chalk">
          <span className="block overflow-hidden">
            <span className="hero-line block">
              <span className="hero-lionel block text-[18vw] text-blau-light sm:text-[9rem] lg:text-[11rem]">Lionel</span>
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="hero-line block">
              <span className="hero-messi block origin-left text-[30vw] sm:text-[15rem] lg:text-[19rem]">Messi</span>
            </span>
          </span>
        </h1>
        <p className="hero-meta mt-6 max-w-md text-base text-chalk sm:text-lg">
          Twenty-plus seasons of goals, trophies and moments, told with type, vectors and verified numbers.
        </p>
        <a href="#career" className="hero-meta mt-8 inline-flex items-center gap-3 font-mono text-sm uppercase tracking-[0.18em] text-chalk hover:text-blau-light">
          <span className="inline-block h-px w-10 bg-blau-light" aria-hidden="true" /> Start the telemetry
        </a>
      </div>

      {/* darkens as the next section slides over */}
      <div className="hero-dim pointer-events-none absolute inset-0 bg-night opacity-0" aria-hidden="true" />
    </section>
  );
}
