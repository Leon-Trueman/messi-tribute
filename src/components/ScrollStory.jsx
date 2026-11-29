import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { photo } from '../data/photos';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);

// Facts only (from src/data/messi.js): 17 Barcelona first-team seasons (2004–05 to 2020–21),
// 2 PSG seasons (2021–22, 2022–23), Inter Miami since 2023, 8 Ballon d'Or. Club names only, no logos.
// lines: the giant name, one or two lines. em: width of the longest line in em of the display font
// (Big Shoulders 900, uppercase, measured in the browser). The type size is min(84vw / em, 38svh),
// so the longest line always fits inside the 8vw side padding at 390, 1280 and 1920.
const CHAPTERS = [
  { lines: ['FC', 'Barcelona'], em: 4.13, note: '17 seasons · 2004–2021', slot: 'barcelona', tint: 'from-blau/90 to-grana/85', color: 'text-blau' },
  { lines: ['Paris', 'Saint-Germain'], em: 5.77, note: '2 seasons · 2021–2023', slot: 'paris', tint: 'from-grana/90 to-blau/85', color: 'text-grana' },
  { lines: ['Inter', 'Miami CF'], em: 3.7, note: 'Since 2023', slot: 'miami', tint: 'from-blau/90 to-ink/80', color: 'text-ink' },
  { lines: ["8× Ballon d'Or"], em: 5.73, note: '2009 – 2023', slot: 'ballondor', tint: 'from-grana/90 to-ink/80', color: 'text-grana' },
];

/**
 * Pinned section: giant type slides horizontally while the page scrolls (scrubbed), each chapter
 * scaling in as it reaches the centre. Reduced motion: no pin, a plain vertical list.
 */
export default function ScrollStory() {
  const root = useRef(null);
  const strip = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const distance = () => strip.current.scrollWidth - window.innerWidth;
      const tween = gsap.to(strip.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      // Only the giant word dims, never below 0.7 (blau/grana/ink at 0.7 on white stay above 3:1 for large text).
      gsap.utils.toArray('.story-word').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.7, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: el, containerAnimation: tween, start: 'left 85%', end: 'center 55%', scrub: true },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="story-title" className="relative overflow-hidden bg-surface">
      <h2 id="story-title" className="sr-only">
        Career in four chapters
      </h2>
      <div className="flex min-h-[100svh] items-center motion-reduce:min-h-0 motion-reduce:py-20">
        <ol
          ref={strip}
          className="flex w-max items-center gap-[12vw] px-[8vw] motion-reduce:w-auto motion-reduce:flex-col motion-reduce:items-start motion-reduce:gap-10"
        >
          {CHAPTERS.map((c, i) => (
            <li key={c.lines.join(" ")} className="story-chapter relative isolate origin-left">
              {photo(c.slot) && (
                // Chapter photo (optimised messi-<slot>.avif/.webp): greyscale + blaugrana tint behind the word.
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[max(62svh,calc(100%+3rem))] -translate-y-1/2 overflow-hidden motion-reduce:h-[120%]">
                  <Photo slot={c.slot} className="block h-full w-full" imgClassName="grayscale" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${c.tint}`} aria-hidden="true" />
                </div>
              )}
              {/* With a photo the text sits on a dark blaugrana tint (white text, gold only on blau/grana);
                  without one it sits on white (blau / grana / ink). */}
              <p className={`label relative ${photo(c.slot) ? '!text-paper' : ''}`}>
                <span className={photo(c.slot) ? 'text-paper' : 'text-accent'}>{String(i + 1).padStart(2, '0')}</span> // {c.note}
              </p>
              <p
                style={{ '--em': c.em }}
                className={`story-word display relative mt-2 origin-left whitespace-nowrap text-[min(calc(84vw/var(--em)),38svh)] motion-reduce:text-[min(calc(84vw/var(--em)),6rem)] ${
                  photo(c.slot) ? (i === CHAPTERS.length - 1 ? 'text-gold' : 'text-paper') : c.color
                }`}
              >
                {c.lines.map((l, j) => (
                  <span key={l} className="block">
                    {j > 0 && <span className="sr-only"> </span>}
                    {l}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
