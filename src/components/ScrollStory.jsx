import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

// Facts only (from src/data/messi.js): 17 Barcelona first-team seasons (2004–05 to 2020–21),
// 2 PSG seasons (2021–22, 2022–23), Inter Miami since 2023, 8 Ballon d'Or.
const CHAPTERS = [
  { word: 'Barcelona', note: '17 seasons · 2004–2021' },
  { word: 'Paris', note: '2 seasons · 2021–2023' },
  { word: 'Miami', note: 'Since 2023' },
  { word: "8× Ballon d'Or", note: '2009 – 2023' },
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
      // Only the giant word dims (min opacity keeps large-text contrast above 3:1); labels stay full contrast.
      gsap.utils.toArray('.story-word').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.7, opacity: 0.45 },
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
    <section ref={root} aria-labelledby="story-title" className="relative overflow-hidden bg-night">
      <h2 id="story-title" className="sr-only">
        Career in four words
      </h2>
      <div className="flex min-h-[100svh] items-center motion-reduce:min-h-0 motion-reduce:py-20">
        <ol
          ref={strip}
          className="flex w-max items-center gap-[12vw] px-[8vw] motion-reduce:w-auto motion-reduce:flex-col motion-reduce:items-start motion-reduce:gap-10"
        >
          {CHAPTERS.map((c, i) => (
            <li key={c.word} className="story-chapter origin-left">
              <p className="label">
                <span className="text-sky">{String(i + 1).padStart(2, '0')}</span> // {c.note}
              </p>
              <p className="story-word display mt-2 origin-left whitespace-nowrap text-[26vw] text-chalk motion-reduce:whitespace-normal motion-reduce:text-7xl sm:text-[17vw]">
                {i === CHAPTERS.length - 1 ? <span className="text-sky">{c.word}</span> : c.word}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
