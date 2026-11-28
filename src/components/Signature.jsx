import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const DURATION = 2.6; // seconds for the writing pass
// A contour runs out along one side of a pen stroke and back along the other; the thick mask
// already covers the stroke on the way out. So each contour is written to OUT of its length in
// its share of DURATION (left to right), then the rest closes in one short pass.
const OUT = 0.55;
const RATIO = '1320 / 1000'; // viewBox of the traced signature (keeps the space reserved, no layout shift)

/**
 * Vectorised signature (potrace, see scripts/vectorize-signature.mjs), written on once when it
 * enters the viewport: thick mask strokes follow each contour left to right and reveal the white
 * fill, while a thin gold "nib" traces ahead and fades out at the end.
 * The path data (~37 KB) is a separate chunk, loaded only when the closing section gets near.
 * Paths use pathLength="1", so the hidden start state needs no measuring; real lengths (for the
 * timing) are measured once, when the animation starts.
 * Decorative (aria-hidden). Reduced motion: shown complete, no animation.
 */
export default function Signature({ className = '' }) {
  const box = useRef(null);
  const svgRef = useRef(null);
  const [sig, setSig] = useState(null);
  const maskId = `sig-mask-${useId().replace(/:/g, '')}`;

  // load the path data when the signature is about one screen away
  useEffect(() => {
    const el = box.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import('../data/signature').then((m) => setSig(m.SIGNATURE));
      },
      { rootMargin: '100% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!sig) return undefined;
    const svg = svgRef.current;
    const masks = [...svg.querySelectorAll('.sig-mask')];
    const nibs = [...svg.querySelectorAll('.sig-nib')];
    if (prefersReducedMotion()) {
      gsap.set(masks, { strokeDashoffset: 0 });
      gsap.set(nibs, { opacity: 0 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      const play = () => {
        const lengths = masks.map((p) => p.getTotalLength());
        const total = lengths.reduce((a, b) => a + b, 0) || 1;
        const tl = gsap.timeline({ defaults: { ease: 'none' } });
        masks.forEach((m, i) => tl.to([m, nibs[i]], { strokeDashoffset: 1 - OUT, duration: (DURATION * lengths[i]) / total }));
        tl.to([...masks, ...nibs], { strokeDashoffset: 0, duration: 0.35, ease: 'power1.out' });
        tl.to(nibs, { opacity: 0, duration: 0.5, ease: 'power1.out' }, '<');
      };
      ScrollTrigger.create({ trigger: svg, start: 'top 80%', once: true, onEnter: play });
    }, svgRef);
    return () => ctx.revert();
  }, [sig]);

  const dash = { pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 };
  return (
    <div ref={box} className={className} style={{ aspectRatio: RATIO }} aria-hidden="true">
      {sig && (
        <svg ref={svgRef} viewBox={sig.viewBox} className="block h-full w-full" focusable="false">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              {sig.strokes.map((d, i) => (
                <path key={i} className="sig-mask" d={d} fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" {...dash} />
              ))}
            </mask>
          </defs>
          <path d={sig.d} fill="currentColor" fillRule="evenodd" mask={`url(#${maskId})`} />
          {sig.strokes.map((d, i) => (
            <path key={i} className="sig-nib" d={d} fill="none" stroke="var(--color-gold-light)" strokeWidth="5" strokeLinecap="round" {...dash} />
          ))}
        </svg>
      )}
    </div>
  );
}
