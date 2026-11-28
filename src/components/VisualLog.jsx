import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { photo, photoAvif, PHOTO_ALT } from '../data/photos';
import Photo from './Photo';

gsap.registerPlugin(ScrollTrigger);

const CENTER = photo('log01');
const CENTER_AVIF = photoAvif('log01');
const CENTER_M = photo('log01Mobile');
const CENTER_M_AVIF = photoAvif('log01Mobile');

// Focal point (kiss + trophy) as fractions of each image: the closed tile is centred on it.
const FOCUS = { desktop: { x: 0.5, y: 0.3 }, mobile: { x: 0.45, y: 0.28 } };
// Intrinsic sizes of the two crops (the photo is fitted with object-contain, so it is never cut).
const SIZE = { desktop: [2400, 1350], mobile: [1176, 1344] };
const START_SCALE = 1.2;

// Tiles around the centre: one photo per moment (public/photos/log-0N-*.avif/.webp), with a short
// caption. Facts only: years and titles from src/data/messi.js, plus two checked facts (91 goals in
// calendar year 2012: Guinness World Records + ESPN; MSN together 2014–2017 with the 2014–15 treble).
// Without a photo a tile falls back to typography (look). Positions are % of the stage:
// m = below 640 px, d = from 640 px.
const TILES = [
  { slot: 'log02', year: '2004–05', title: 'First season', note: 'Barcelona first team', look: 'light', m: [4, 8, 30, 23], d: [4, 12, 14, 40] },
  { slot: 'log03', year: '2012', title: '91 goals', note: 'In one calendar year', look: 'grana', m: [36, 9, 28, 20], d: [21, 8, 13, 25] },
  { slot: 'log04', year: '2021', title: 'Copa América', note: 'Argentina', look: 'outline', m: [67, 8, 29, 23], d: [67, 8, 13, 26] },
  { slot: 'log05', year: '2023', title: "8th Ballon d'Or", note: 'Eight wins, 2009–2023', look: 'light', m: [4, 69, 29, 23], d: [83, 14, 13, 36] },
  { slot: 'log06', year: '2014–2017', title: 'MSN', note: 'Messi, Suárez, Neymar · treble 2014–15', look: 'stripes', m: [36, 70, 28, 20], d: [20, 66, 15, 28] },
  { slot: 'log07', year: 'El Clásico', title: 'Barcelona v Real Madrid', note: 'La Liga', look: 'grana', m: [67, 69, 29, 23], d: [66, 62, 15, 30] },
];

const LOOKS = {
  light: 'surface-light bg-surface text-fg',
  grana: 'surface-grana bg-surface text-fg',
  stripes: 'stripes-blaugrana border border-line [--stripe:28px] text-paper',
  outline: 'border border-line text-fg',
};

const pos = ([l, t, w, h]) => ({ l: `${l}%`, t: `${t}%`, w: `${w}%`, h: `${h}%` });

/**
 * Visual Log: zoom parallax. While the stage is pinned, the centre frame opens from a small tile
 * to the full screen (clip-path, so the photo stays sharp) and the moment tiles drift outwards.
 * Mobile: the frame opens to full width in a 7:8 crop on the face + trophy.
 * Reduced motion: no pin, the photo is shown open and the tiles sit in a grid below it.
 */
export default function VisualLog() {
  const root = useRef(null);
  const stage = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const mobile = () => window.innerWidth < 640;
      const el = stage.current;
      const img = el.querySelector('.vl-img');
      // Offset (in % of the img box) that puts the focal point in the centre of the frame. The
      // photo is contained (letterboxed) inside the box, so map the focus through the fitted rect.
      const focusShift = (axis) => {
        const [iw, ih] = mobile() ? SIZE.mobile : SIZE.desktop;
        const f = mobile() ? FOCUS.mobile : FOCUS.desktop;
        const W = img.clientWidth || 1;
        const H = img.clientHeight || 1;
        const r = Math.min(W / iw, H / ih);
        const p = axis === 'x' ? ((W - iw * r) / 2 + f.x * iw * r) / W : ((H - ih * r) / 2 + f.y * ih * r) / H;
        return (0.5 - p) * START_SCALE * 100;
      };
      const tl = gsap.timeline({ defaults: { ease: 'none' } });

      tl.fromTo(el, { '--vl-p': 1 }, { '--vl-p': 0, ease: 'power1.inOut', duration: 1 }, 0);
      if (CENTER) {
        tl.fromTo(
          '.vl-img',
          {
            scale: START_SCALE,
            xPercent: () => focusShift('x'),
            yPercent: () => focusShift('y'),
          },
          { scale: 1, xPercent: 0, yPercent: 0, ease: 'power1.inOut', duration: 1 },
          0,
        );
      }
      gsap.utils.toArray('.vl-tile', el).forEach((tile) => {
        // drift away from the centre of the stage (offsets ignore transforms, so they stay stable)
        const dx = () => tile.offsetLeft + tile.offsetWidth / 2 - el.offsetWidth / 2;
        const dy = () => tile.offsetTop + tile.offsetHeight / 2 - el.offsetHeight / 2;
        tl.to(tile, { x: () => dx() * 1.2, y: () => dy() * 1.2, scale: 0.85, opacity: 0, ease: 'power1.in', duration: 0.8 }, 0);
      });
      tl.fromTo('.vl-caption', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.2 }, 0.8);
      tl.to({}, { duration: 0.25 }); // short hold on the open photo

      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=160%',
        pin: true,
        scrub: 0.6,
        animation: tl,
        invalidateOnRefresh: true,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="visual-log" aria-labelledby="visual-log-title" className="surface-blau scroll-mt-16 bg-surface text-fg">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-8">
        <p className="label">05 // Visual log</p>
        <h2 id="visual-log-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          Moments <span className="text-accent">that stayed</span>
        </h2>
        <p className="mt-4 max-w-xl text-muted">The night the last trophy missing from the list arrived, and the moments around it.</p>
      </div>

      <div ref={stage} className="vl-stage relative h-[100svh] overflow-hidden">
        {/* centre frame: World Cup 2022 */}
        <figure className="vl-frame absolute inset-x-0 top-1/2 m-0 h-[min(114.29vw,100svh)] -translate-y-1/2 overflow-hidden bg-card sm:inset-x-0 sm:bottom-0 sm:top-[3.75rem] sm:h-auto sm:translate-y-0 motion-reduce:top-0 motion-reduce:translate-y-0">
          {CENTER ? (
            <>
            {/* blurred copy of the same file fills the sides when the screen is wider than the photo */}
            <picture aria-hidden="true">
              {CENTER_M_AVIF && <source media="(max-width: 639px)" type="image/avif" srcSet={CENTER_M_AVIF} />}
              {CENTER_M && <source media="(max-width: 639px)" srcSet={CENTER_M} />}
              {CENTER_AVIF && <source type="image/avif" srcSet={CENTER_AVIF} />}
              <img src={CENTER} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-2xl [will-change:transform]" />
            </picture>
            <div className="absolute inset-0 bg-ink/40" aria-hidden="true" />
            <picture>
              {CENTER_M_AVIF && <source media="(max-width: 639px)" type="image/avif" srcSet={CENTER_M_AVIF} />}
              {CENTER_M && <source media="(max-width: 639px)" srcSet={CENTER_M} />}
              {CENTER_AVIF && <source type="image/avif" srcSet={CENTER_AVIF} />}
              <img
                src={CENTER}
                alt={PHOTO_ALT.log01}
                loading="lazy"
                decoding="async"
                width="2400"
                height="1350"
                className="vl-img relative h-full w-full object-contain"
              />
            </picture>
            </>
          ) : (
            <div className="flex h-full items-center justify-center" aria-hidden="true">
              <span className="display outline-white text-[40vw] sm:text-[24vw]">2022</span>
            </div>
          )}
          <figcaption className="vl-caption absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/50 to-transparent px-4 pt-20 pb-5 sm:px-10 sm:pb-10">
            <p className="label !text-paper">01 // Argentina</p>
            <p className="display mt-1 text-4xl text-paper sm:text-7xl">
              World Cup <span className="text-gold-light">2022</span>
            </p>
            <p className="mt-1 text-sm text-paper sm:text-base">Champions, and the Golden Ball for the second time.</p>
          </figcaption>
        </figure>

        {/* moment tiles */}
        <ul className="vl-tiles pointer-events-none absolute inset-0" aria-label="More moments">
          {TILES.map((t) => {
            const m = t.m ? pos(t.m) : null;
            const d = pos(t.d);
            return (
              <li
                key={t.slot}
                className={`vl-tile absolute flex flex-col justify-between overflow-hidden rounded-2xl p-2.5 sm:p-4 ${
                  photo(t.slot) ? 'text-paper' : LOOKS[t.look]
                } ${m ? '' : 'max-sm:hidden'}`}
                style={{
                  '--l': m?.l,
                  '--t': m?.t,
                  '--w': m?.w,
                  '--h': m?.h,
                  '--ld': d.l,
                  '--td': d.t,
                  '--wd': d.w,
                  '--hd': d.h,
                }}
              >
                {photo(t.slot) && (
                  <>
                    <Photo slot={t.slot} className="absolute inset-0 block" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/40" aria-hidden="true" />
                  </>
                )}
                <span
                  className={`relative font-mono text-[0.65rem] uppercase tracking-[0.14em] sm:text-xs ${
                    photo(t.slot) || t.look === 'stripes' ? 'text-paper' : 'text-accent'
                  }`}
                >
                  {t.year}
                </span>
                <span className="relative">
                  <span className="display block text-base leading-none sm:text-[min(1.9vw,1.9rem)]">{t.title}</span>
                  <span className={`mt-1 block text-[0.65rem] leading-snug sm:text-xs ${photo(t.slot) || t.look === 'stripes' ? 'text-paper' : 'text-muted'}`}>
                    {t.note}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
