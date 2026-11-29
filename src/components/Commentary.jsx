import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { SOURCES } from '../data/messi';
import { photo } from '../data/photos';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);

// Commentary quotes. Rule: a quote is shown only when at least two sources print the same words.
// Checked 29 Nov 2026. Moments searched without a match in two sources (so not shown):
// Copa del Rey final v Athletic Club 2015, Barcelona v Liverpool 2019 free kick, Ecuador v Argentina 2017.
// El Clásico 2017 (Ray Hudson) was added later at the owner's request, with only the words both sources print.
const MAIN = {
  // Peter Drury after Montiel's winning penalty. Sentences 1–2: Planet Football (exact) and Qatar
  // Tribune; 3–4: SPORTbible (exact) and Qatar Tribune (all four, printed with small typos).
  lines: [
    'Lionel Messi has conquered his final peak.',
    'Lionel Messi has shaken hands with paradise.',
    'The little boy from Rosario, Santa Fe, has just pitched up in heaven.',
    'He climbs into a galaxy of his own.',
  ],
  who: 'Peter Drury',
  when: '2022 FIFA World Cup final',
  sources: ['qt-drury', 'pf-drury', 'sb-drury'],
};

const SECOND = {
  // Words printed by both sources (SI: "It's astonishing! It's absolutely world-class!";
  // Planet Football: "...that's ASTONISHING! IT'S ABSOLUTELY WORLD CLASS").
  text: "It's absolutely world class!",
  who: 'Martin Tyler',
  when: 'Barcelona v Bayern Munich, Champions League semi-final, 6 May 2015',
  sources: ['si-tyler', 'pf-tyler'],
};

const THIRD = {
  // Ray Hudson (beIN Sports) on Messi's last-kick winner. Only the words both sources print:
  // Planet Football: "The menacing man arrives and sinks his flaming spear into the hearts of Real Madrid."
  // Paste Magazine:  "Again, the medicine man arrives, and sinks his flaming spear into the hearts of Real Madrid."
  text: 'sinks his flaming spear into the hearts of Real Madrid.',
  who: 'Ray Hudson',
  when: 'Real Madrid v Barcelona, El Clásico, Santiago Bernabéu, 23 April 2017',
  sources: ['pf-hudson', 'paste-hudson'],
};

const src = (id) => SOURCES.find((s) => s.id === id);
const shortName = (id) => src(id).name.split(':')[0];

function SourceLinks({ ids }) {
  return (
    <span>
      Sources:{' '}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && ' · '}
          <a href={src(id).url} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent">
            {shortName(id)}
          </a>
        </span>
      ))}
    </span>
  );
}

/**
 * Commentary: the Drury call in giant editorial type with a huge quote mark; each sentence rises out
 * of a mask as the quote scrolls into view. Reduced motion: shown in full, no reveal.
 */
export default function Commentary() {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Masked line reveal (no low-opacity text, so contrast holds at every moment).
      gsap.fromTo(
        '.cm-line',
        { yPercent: 105 },
        { yPercent: 0, duration: 1, stagger: 0.14, ease: 'power4.out', scrollTrigger: { trigger: '.cm-quote', start: 'top 78%', once: true } },
      );
      gsap.fromTo(
        '.cm-mark',
        { yPercent: 20, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.cm-quote', start: 'top 95%', end: 'top 50%', scrub: 0.4 } },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="commentary" aria-labelledby="commentary-title" className="scroll-mt-16 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">07 // Commentary</p>
        <h2 id="commentary-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          The <span className="text-grana">call</span>
        </h2>

        <figure className="relative mt-24 sm:mt-36">
          <span
            className="cm-mark display pointer-events-none absolute -top-20 -left-2 select-none text-[12rem] leading-none text-grana sm:-top-36 sm:-left-6 sm:text-[22rem]"
            aria-hidden="true"
          >
            “
          </span>
          <blockquote className="cm-quote relative">
            {MAIN.lines.map((line) => (
              <p key={line} className="display overflow-hidden pb-[0.08em] text-[9.5vw] leading-[0.95] text-blau sm:text-[5.6vw] lg:text-[4.6rem]">
                <span className="cm-line block">{line}</span>
              </p>
            ))}
          </blockquote>
          <figcaption className="mt-8 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="font-mono text-sm uppercase tracking-[0.16em] text-fg">
              <span className="text-grana">{MAIN.who}</span>, {MAIN.when}
            </span>
            <span className="text-sm text-muted">
              <SourceLinks ids={MAIN.sources} />
            </span>
          </figcaption>
        </figure>

        <div className="mt-20 grid gap-6 sm:mt-28 lg:grid-cols-2">
          {/* Bayern 2015, next to the log-06 photo (Barcelona, MSN era 2014–2017): mirrors the Hudson card */}
          <figure className="surface-blau grid overflow-hidden rounded-3xl bg-surface text-fg sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            {photo('log06') && <Photo slot="log06" className="block aspect-[4/3] sm:order-last sm:aspect-auto sm:h-full" />}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <blockquote>
                <p className="display text-4xl leading-none sm:text-5xl">
                  <span className="text-accent" aria-hidden="true">“</span>
                  {SECOND.text}
                  <span className="text-accent" aria-hidden="true">”</span>
                </p>
              </blockquote>
              <figcaption className="mt-5 space-y-1">
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-fg sm:text-sm">
                  <span className="text-accent">{SECOND.who}</span>, {SECOND.when}
                </span>
                <span className="block text-sm text-muted">
                  <SourceLinks ids={SECOND.sources} />
                </span>
              </figcaption>
            </div>
          </figure>

          {/* El Clásico 2017, next to the log-07 photo */}
          <figure className="surface-blau grid overflow-hidden rounded-3xl bg-surface text-fg sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            {photo('log07') && <Photo slot="log07" className="block aspect-[4/3] sm:aspect-auto sm:h-full" />}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <blockquote>
                <p className="display text-4xl leading-none sm:text-5xl">
                  <span className="text-accent" aria-hidden="true">“</span>…{THIRD.text}
                  <span className="text-accent" aria-hidden="true">”</span>
                </p>
              </blockquote>
              <figcaption className="mt-5 space-y-1">
                <span className="block font-mono text-xs uppercase tracking-[0.16em] text-fg sm:text-sm">
                  <span className="text-accent">{THIRD.who}</span>, {THIRD.when}
                </span>
                <span className="block text-sm text-muted">
                  <SourceLinks ids={THIRD.sources} />
                </span>
              </figcaption>
            </div>
          </figure>
        </div>

        <p className="mt-8 max-w-2xl text-sm text-muted">
          A commentary quote is shown only when at least two sources print the same words.
        </p>
      </div>
    </section>
  );
}
