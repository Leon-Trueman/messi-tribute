import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PitchPattern from './PitchPattern';
import Ball3D from './Ball3D';
import { prefersReducedMotion } from '../lib/motion';
import { STATS_AS_OF } from '../data/messi';
import { photo, photoAvif, PHOTO_ALT, PHOTO_CREDITS } from '../data/photos';

const HERO_PHOTO = photo('hero');
const HERO_AVIF = photoAvif('hero');
const HERO_CREDIT = PHOTO_CREDITS.hero;

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready }) {
  const root = useRef(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Entrance: masked kinetic headline (pattern from the base's storytelling section)
      gsap.fromTo('.hero-line', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' });
      gsap.fromTo('.hero-stripes', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power4.out' });
      gsap.fromTo('.hero-ten', { scale: 0.6, opacity: 0, rotate: -8 }, { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: 'expo.out', delay: 0.15 });
      gsap.fromTo('.hero-ball', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.25 });
      gsap.fromTo('.hero-meta', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, delay: 0.45 });

      // Scroll motion while the hero is pinned: type moves a little (never reaching the stripe
      // block), light parallax on the visual, and the hero fades as the next section slides over.
      // All of it lives in ONE timeline driven by the pin's own ScrollTrigger. (Separate triggers
      // created after the pin get offset by the pin duration and would only run once the hero has
      // already scrolled away.)
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      tl.to('.hero-messi', { scale: 1.1, xPercent: 4 }, 0)
        .to('.hero-lionel', { xPercent: -15 }, 0)
        .to('.hero-ten-wrap', { yPercent: -12, scale: 1.1 }, 0)
        .to('.hero-dim', { opacity: 0.85 }, 0)
        .to('.hero-pitch', { yPercent: 12 }, 0);
      if (HERO_PHOTO) tl.to('.hero-photo-wrap', { yPercent: -8, scale: 1.04 }, 0);

      // Pinned hero: the next section slides over it (pinSpacing false).
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        pin: true,
        pinSpacing: false,
        animation: tl,
        scrub: true,
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative flex h-[100svh] min-h-[38rem] items-end overflow-hidden bg-surface pb-12 sm:items-center sm:pb-0"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <PitchPattern className="hero-pitch pointer-events-none absolute inset-0 h-full w-full text-accent/10" />

      {/* Big vertical blaugrana stripe block (pattern only, no crest) with the ball or the photo */}
      <div
        className="hero-stripes stripes-blaugrana absolute inset-x-0 top-0 h-[46svh] overflow-hidden [--stripe:44px] sm:inset-x-auto sm:inset-y-0 sm:right-0 sm:h-full sm:w-[40%] sm:[--stripe:64px]"
        style={{ clipPath: 'inset(0 0 0 0)' }}
      >
        {/* wrappers carry the scroll motion; the inner elements carry the entrance animation */}
        <div className="hero-ten-wrap pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="hero-ten display outline-white absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[52vw] opacity-80 sm:text-[30vw] lg:text-[26rem]">
            10
          </span>
        </div>
        {HERO_PHOTO ? (
          <>
            {/* Optimised cutout (npm run photos:hero): AVIF first, WebP fallback; preloaded at build time. */}
            <div className="hero-photo-wrap pointer-events-none absolute inset-0 origin-bottom">
              <picture>
                {HERO_AVIF && <source type="image/avif" srcSet={HERO_AVIF} />}
                <img
                  src={HERO_PHOTO}
                  alt={PHOTO_ALT.hero}
                  fetchpriority="high"
                  width="1200"
                  height="1500"
                  className="hero-photo hero-ball absolute bottom-0 left-1/2 h-auto max-h-[96%] w-auto max-w-full -translate-x-1/2 object-contain object-bottom"
                />
              </picture>
            </div>
            {HERO_CREDIT && (
              <p className="absolute bottom-2 right-2 max-w-[90%] bg-ink/85 px-2 py-1 font-mono text-[10px] text-paper">
                {HERO_CREDIT}
              </p>
            )}
          </>
        ) : (
          <Ball3D className="hero-ball absolute left-1/2 top-1/2 h-[min(36svh,80vw)] w-[min(36svh,80vw)] -translate-x-1/2 -translate-y-1/2 sm:h-[min(30vw,26rem)] sm:w-[min(30vw,26rem)]" />
        )}
      </div>

      <div className="relative w-full px-4 sm:w-[60%] sm:pl-10 sm:pr-6 lg:pl-16">
        <p className="hero-meta label mb-4">Fan tribute · Stats as of {STATS_AS_OF}</p>
        <h1 id="hero-title" className="display">
          <span className="block overflow-hidden">
            <span className="hero-line block">
              <span className="hero-lionel block text-[18vw] text-blau sm:text-[min(9vw,8.5rem)]">Lionel</span>
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="hero-line block">
              <span className="hero-messi block origin-left text-[30vw] text-grana sm:text-[min(16vw,15rem)]">Messi</span>
            </span>
          </span>
        </h1>
        <p className="hero-meta mt-5 max-w-md text-base text-fg sm:text-lg">
          Twenty-plus seasons of goals, trophies and moments, told with type, vectors and verified numbers.
        </p>
        <a href="#career" className="hero-meta mt-6 inline-flex items-center gap-3 font-mono text-sm uppercase tracking-[0.18em] text-fg hover:text-accent">
          <span className="inline-block h-px w-10 bg-accent" aria-hidden="true" /> Start the telemetry
        </a>
      </div>

      {/* fades as the next section slides over */}
      <div className="hero-dim pointer-events-none absolute inset-0 bg-surface opacity-0" aria-hidden="true" />
    </section>
  );
}
