import { useEffect, useRef, useSyncExternalStore } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { photo, photoAvif, PHOTO_ALT } from '../data/photos';
import { individualAwards } from '../data/messi';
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

// Award tiles: counts and years are counted from the verified awards list (src/data/messi.js),
// never typed by hand.
const byType = (type, re) => individualAwards.filter((a) => a.type === type && (!re || re.test(a.label)));
const laureus = byType('laureus');
const goldenShoe = byType('goldenshoe');
const playmaker = byType('iffhs', /World's Best Playmaker/);
const iffhsBest = byType('iffhs', /World's Best Player/);
const iffhsScorer = byType('iffhs', /International Goal Scorer/);
const goldenBall = byType('tournament', /World Cup Golden Ball/);
const years = (list) => list.map((a) => a.when).join(' · ');
const shared = (list) => list.filter((a) => /shared/i.test(a.label)).map((a) => a.when);
const span = (list) => (list.length > 1 ? `${list[0].when} to ${list[list.length - 1].when}` : list[0]?.when);

// Tiles around the centre: one photo per moment (public/photos/log-NN-*.avif/.webp), with a short
// caption. Facts only: years and titles from src/data/messi.js, plus two checked facts (91 goals in
// calendar year 2012: Guinness World Records + ESPN; MSN 2014–2017 with the 2014–15 treble:
// Planet Football + 90min). Without a photo a tile falls back to typography (look).
// d = desktop position, % of the stage [left, top, width, height]: four tiles per side, one above
// and one below the centre frame (36–64 %), all inside 3–97 % across and 8–94 % down, so nothing
// touches the screen edge or the header at 1280 or 1920. Below 640 px the tiles are a 2-column
// grid under the stage instead.
const TILES = [
  // left side
  { slot: 'log02', year: '2004–05', title: 'First season', note: 'Barcelona first team', look: 'light', d: [3, 10, 13, 34] },
  { slot: 'log03', year: '2012', title: '91 goals', note: 'In one calendar year', look: 'grana', d: [18, 20, 12, 26] },
  { slot: 'log06', year: '2014–2017', title: 'MSN', note: 'Messi, Suárez, Neymar · treble 2014–15', look: 'stripes', d: [4, 52, 16, 30] },
  { slot: 'log08', year: years(laureus), title: `${laureus.length}× Laureus`, note: `World Sportsman of the Year${shared(laureus).length ? ` · ${shared(laureus).join(', ')} shared` : ''}`, look: 'grana', d: [23, 58, 12, 28] },
  // above / below the frame
  { slot: 'log04', year: '2021', title: 'Copa América', note: 'Argentina', look: 'outline', d: [42, 8, 16, 25] },
  { slot: 'log07', year: 'El Clásico', title: 'Barcelona v Real Madrid', note: 'La Liga', look: 'grana', d: [42, 68, 16, 26] },
  // right side
  { slot: 'log05', year: '2023', title: "8th Ballon d'Or", note: 'Eight wins, 2009–2023', look: 'light', d: [84, 10, 13, 34] },
  { slot: 'log09', year: span(goldenShoe), title: `${goldenShoe.length}× Golden Shoe`, note: 'European Golden Shoe', look: 'light', d: [70, 20, 12, 26] },
  {
    slot: 'log10',
    // The photo shows the 2022 Best Player and Best International Goal Scorer trophies.
    year: [...new Set([...iffhsBest, ...iffhsScorer].map((a) => a.when))].join(' · '),
    title: 'IFFHS Awards',
    note: [
      ...iffhsBest.map((a) => `Best Player ${a.when}`),
      ...iffhsScorer.map((a) => `Best International Goal Scorer ${a.when}`),
      `${playmaker.length}× Playmaker (${playmaker.map((a) => a.when).join(', ')})`,
    ].join(' · '),
    look: 'outline',
    d: [80, 52, 16, 30],
  },
  { slot: 'log11', year: years(goldenBall), title: `${goldenBall.length}× Golden Ball`, note: 'FIFA World Cup best player', look: 'grana', d: [65, 58, 12, 28] },
];

const LOOKS = {
  light: 'surface-light bg-surface text-fg',
  grana: 'surface-grana bg-surface text-fg',
  stripes: 'stripes-blaugrana border border-line [--stripe:28px] text-paper',
  outline: 'border border-line text-fg',
};

// Only the tile set the screen needs is rendered: tiles around the frame from 640 px, the 2-column
// grid below that (keeps the DOM and the scroll setup small).
const WIDE = '(min-width: 640px)';
const subscribeWide = (cb) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const getWide = () => window.matchMedia(WIDE).matches;

const pos = ([l, t, w, h]) => ({ '--ld': `${l}%`, '--td': `${t}%`, '--wd': `${w}%`, '--hd': `${h}%` });

/** Caption + photo of one tile (shared by the desktop stage and the mobile grid). */
function TileBody({ t }) {
  const has = Boolean(photo(t.slot));
  return (
    <>
      {has && (
        <>
          <Photo slot={t.slot} className="absolute inset-0 block" />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/65" aria-hidden="true" />
        </>
      )}
      <span className={`relative font-mono text-[0.65rem] uppercase tracking-[0.14em] sm:text-xs ${has || t.look === 'stripes' ? 'text-paper' : 'text-accent'}`}>
        {t.year}
      </span>
      <span className="relative">
        <span className="display block text-lg leading-none sm:text-[min(1.7vw,1.8rem)]">{t.title}</span>
        <span className={`mt-1 block text-[0.7rem] leading-snug sm:text-xs ${has || t.look === 'stripes' ? 'text-paper' : 'text-muted'}`}>{t.note}</span>
      </span>
    </>
  );
}

/**
 * Visual Log: zoom parallax. While the stage is pinned, the centre frame opens from a small tile
 * to the full screen (clip-path, so the photo stays sharp) and the moment tiles drift outwards.
 * Mobile: the frame opens to full width in a 7:8 crop on the face + trophy.
 * Reduced motion: no pin, the photo is shown open and the tiles sit in a grid below it.
 */
export default function VisualLog() {
  const root = useRef(null);
  const stage = useRef(null);
  const wide = useSyncExternalStore(subscribeWide, getWide, () => true);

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
  }, [wide]);

  return (
    <section ref={root} id="visual-log" aria-labelledby="visual-log-title" className="surface-blau scroll-mt-16 bg-surface text-fg">
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-8">
        <p className="label">05 // Visual log</p>
        <h2 id="visual-log-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          Moments <span className="text-accent">that stayed</span>
        </h2>
        <p className="body-text mt-4">The night the last trophy missing from the list arrived, and the moments around it.</p>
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

        {/* moment tiles around the frame (from 640 px; the mobile grid below replaces them) */}
        {wide && (
        <ul className="vl-tiles pointer-events-none absolute inset-0 max-sm:hidden" aria-label="More moments">
          {TILES.map((t) => (
            <li
              key={t.slot}
              className={`vl-tile absolute flex flex-col justify-between overflow-hidden rounded-2xl p-4 ${photo(t.slot) ? 'text-paper' : LOOKS[t.look]}`}
              style={pos(t.d)}
            >
              <TileBody t={t} />
            </li>
          ))}
        </ul>
        )}
      </div>

      {/* below 640 px: the same moments as a tidy 2-column grid under the stage */}
      {!wide && (
      <ul className="grid grid-cols-2 gap-3 px-4 pt-6 pb-16 sm:hidden" aria-label="More moments">
        {TILES.map((t) => (
          <li
            key={t.slot}
            className={`relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl p-3 ${photo(t.slot) ? 'text-paper' : LOOKS[t.look]}`}
          >
            <TileBody t={t} />
          </li>
        ))}
      </ul>
      )}
    </section>
  );
}
