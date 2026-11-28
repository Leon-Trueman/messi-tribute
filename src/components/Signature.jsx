import { useEffect, useId, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';
import { SIGNATURE } from '../data/signature';

gsap.registerPlugin(ScrollTrigger);

const DURATION = 2.6; // seconds for the whole signature

/**
 * Vectorised signature (potrace, see scripts/vectorize-signature.mjs), written on once when it
 * enters the viewport: thick mask strokes follow each contour left to right and reveal the white
 * fill, while a thin gold "nib" traces ahead and fades out at the end.
 * Decorative (aria-hidden). Reduced motion: shown complete, no animation.
 */
export default function Signature({ className = '' }) {
  const root = useRef(null);
  const maskId = `sig-mask-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    const svg = root.current;
    const masks = [...svg.querySelectorAll('.sig-mask')];
    const nibs = [...svg.querySelectorAll('.sig-nib')];
    if (prefersReducedMotion()) {
      gsap.set(masks, { strokeDashoffset: 0 });
      gsap.set(nibs, { opacity: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      const lengths = masks.map((p) => p.getTotalLength());
      const total = lengths.reduce((a, b) => a + b, 0) || 1;
      gsap.set([...masks, ...nibs], { strokeDasharray: (i, el) => `${el.getTotalLength()} ${el.getTotalLength()}` });
      gsap.set([...masks, ...nibs], { strokeDashoffset: (i, el) => el.getTotalLength() });
      // A contour runs out along one side of a pen stroke and back along the other; the thick mask
      // already covers the stroke on the way out. So each contour is written to ~55% in its share of
      // DURATION (left to right), then the rest closes in one short pass while the gold nib fades.
      const OUT = 0.55;
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      masks.forEach((m, i) => {
        const d = (DURATION * lengths[i]) / total;
        tl.to([m, nibs[i]], { strokeDashoffset: (j, el) => el.getTotalLength() * (1 - OUT), duration: d });
      });
      tl.to([...masks, ...nibs], { strokeDashoffset: 0, duration: 0.35, ease: 'power1.out' });
      tl.to(nibs, { opacity: 0, duration: 0.5, ease: 'power1.out' }, '<');
      ScrollTrigger.create({ trigger: svg, start: 'top 80%', once: true, onEnter: () => tl.play() });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={root} viewBox={SIGNATURE.viewBox} className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {SIGNATURE.strokes.map((d, i) => (
            <path key={i} className="sig-mask" d={d} fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </mask>
      </defs>
      <path d={SIGNATURE.d} fill="currentColor" fillRule="evenodd" mask={`url(#${maskId})`} />
      {SIGNATURE.strokes.map((d, i) => (
        <path key={i} className="sig-nib" d={d} fill="none" stroke="var(--color-gold-light)" strokeWidth="5" strokeLinecap="round" />
      ))}
    </svg>
  );
}
