import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ERAS } from '../data/eras';
import { photo } from '../data/photos';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);

// Pin length as a share of the row's travel: below 1 the row moves faster than the page scrolls,
// so ten panels pass in about five screens of scrolling instead of nine.
const SPEED = 0.55;

const TONES = {
  blau: 'surface-blau',
  grana: 'surface-grana',
  white: 'surface-light',
};
const num = (i) => String(i + 1).padStart(2, '0');

function Panel({ e, i }) {
  const has = Boolean(photo(e.slot));
  return (
    <li className={`era-panel ${TONES[e.tone]} bg-surface text-fg`} aria-labelledby={`era-${i}`}>
      {e.argentina && <span className="absolute inset-x-0 top-0 z-10 h-2 bg-celeste sm:top-14 motion-reduce:sm:top-0" aria-hidden="true" />}
      <div className="era-photo">
        {has ? (
          <Photo slot={e.slot} className="era-img absolute inset-0 block" />
        ) : (
          // No photo: the panel number as a typographic block.
          <span className="display absolute inset-0 flex items-end p-4 text-[40vw] leading-[0.8] text-line sm:text-[18vw]" aria-hidden="true">
            {num(i)}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-col justify-end p-5 sm:p-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          <span>
            {num(i)} / {String(ERAS.length).padStart(2, '0')}
          </span>
          {e.argentina && <span className="bg-celeste px-2 py-0.5 text-ink">Argentina</span>}
          {e.playful && <span className="rotate-3 bg-gold px-2 py-0.5 text-ink">Fan meme</span>}
        </p>
        <p className="era-tag mt-3 font-mono text-sm uppercase tracking-[0.14em] text-accent sm:text-base">{e.era}</p>
        <h3
          id={`era-${i}`}
          lang={e.nameLang}
          className={`era-name display mt-2 origin-left text-[13vw] leading-[0.85] text-accent sm:text-[min(7vw,14svh)] ${e.playful ? '-rotate-3' : ''}`}
        >
          {e.name}
        </h3>
        {e.sub && (
          <p lang={e.subLang} className="display mt-3 text-3xl leading-none text-fg sm:text-[min(3vw,6svh)]">
            {e.subLang === 'id' ? `“${e.sub}”` : e.sub}
          </p>
        )}
        <p className="body-text mt-4 text-[15px] sm:text-base">{e.fact}</p>
      </div>
    </li>
  );
}

/**
 * Messi Eras: ten fan-named eras in a pinned horizontal row (like the club story). Scrolling down
 * moves the row left; each giant name slides and scales in while its photo drifts the other way
 * (parallax: the photo moves slower than the text). Phones: native swipe row with snap points.
 * Reduced motion: a vertical stack, no pin, no parallax.
 */
export default function Eras() {
  const root = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const row = track.current;
      const distance = () => row.scrollWidth - window.innerWidth;
      const tween = gsap.to(row, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance() * SPEED}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      const across = (el) => ({ trigger: el, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true });
      gsap.utils.toArray('.era-panel', root.current).forEach((p) => {
        const name = p.querySelector('.era-name');
        const img = p.querySelector('.era-img img');
        const tag = p.querySelector('.era-tag');
        gsap.fromTo(name, { xPercent: 28, scale: 0.84 }, { xPercent: -8, scale: 1, ease: 'none', scrollTrigger: across(p) });
        if (img) gsap.fromTo(img, { xPercent: -8, scale: 1.22 }, { xPercent: 8, scale: 1.22, ease: 'none', scrollTrigger: across(p) });
        gsap.fromTo(
          tag,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 80%', end: 'left 35%', scrub: true } },
        );
      });
    });
    return () => mm.revert();
  }, []);

  const heading = (
    <>
      <p className="label">05 // Fan-named eras</p>
      <h2 className="display mt-3 text-[18vw] leading-[0.85] text-fg sm:text-[min(9vw,20svh)]">
        Messi <span className="text-grana">Eras</span>
      </h2>
      <p className="body-text mt-5">Ten nicknames from the fans, said with love. One checked fact each.</p>
    </>
  );

  return (
    <section ref={root} id="eras" aria-label="Messi Eras, fan-named eras" className="relative scroll-mt-16 overflow-hidden bg-surface">
      {/* Phones: heading above the swipe row */}
      <div className="px-4 pt-24 pb-6 sm:hidden">
        {heading}
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted motion-reduce:hidden" aria-hidden="true">
          Swipe →
        </p>
      </div>
      <ol
        ref={track}
        className="eras-track"
        tabIndex={0}
        aria-label="Ten eras, scroll sideways on small screens"
      >
        <li className="era-intro hidden flex-col justify-center bg-surface px-[6vw] sm:flex motion-reduce:pt-24">
          {heading}
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted motion-reduce:hidden" aria-hidden="true">
            Scroll →
          </p>
        </li>
        {ERAS.map((e, i) => (
          <Panel key={e.slot} e={e} i={i} />
        ))}
      </ol>
    </section>
  );
}
