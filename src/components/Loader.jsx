import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// Adapted from the base's aperture preloader: a GSAP counter fills a ring (pausing on 10),
// then an iris mask opens onto the page. The page is already rendered underneath.
// Shown once per session, skippable with any key or click, never shown with reduced motion.

const CIRC = 238.76; // 2 * PI * 38

export default function Loader({ onDone }) {
  const [value, setValue] = useState(0);
  const root = useRef(null);
  const ring = useRef(null);
  const center = useRef(null);

  useEffect(() => {
    const counter = { v: 0 };
    const draw = () => {
      const v = Math.round(counter.v);
      setValue(v);
      if (ring.current) ring.current.style.strokeDashoffset = String(CIRC - (v / 100) * CIRC);
    };

    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(counter, { v: 10, duration: 0.3, ease: 'power1.in', onUpdate: draw })
      .to({}, { duration: 0.12 })
      .to(counter, { v: 100, duration: 0.4, ease: 'power2.out', onUpdate: draw });

    const iris = { r: 0 };
    const max = Math.hypot(window.innerWidth, window.innerHeight);
    tl.to(center.current, { opacity: 0, scale: 0.85, duration: 0.15 }, '>-0.02').to(
      iris,
      {
        r: max,
        duration: 0.35,
        ease: 'power3.inOut',
        onUpdate: () => {
          const m = `radial-gradient(circle at 50% 50%, transparent ${iris.r}px, black ${iris.r + 2}px)`;
          if (root.current) {
            root.current.style.webkitMaskImage = m;
            root.current.style.maskImage = m;
          }
        },
      },
      '<',
    );

    const skip = (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      tl.kill();
      onDone();
    };
    window.addEventListener('keydown', skip, true);
    window.addEventListener('pointerdown', skip, true);
    return () => {
      tl.kill();
      window.removeEventListener('keydown', skip, true);
      window.removeEventListener('pointerdown', skip, true);
    };
  }, [onDone]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-surface"
      role="status"
      aria-label="Loading tribute"
    >
      <div ref={center} className="flex flex-col items-center">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg className="h-28 w-28 -rotate-90" aria-hidden="true">
            <circle cx="50%" cy="50%" r="38" className="fill-none stroke-line" strokeWidth="2" />
            <circle
              ref={ring}
              cx="50%"
              cy="50%"
              r="38"
              className="fill-none stroke-accent"
              strokeWidth="2.5"
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC}
              strokeLinecap="round"
            />
          </svg>
          <span className="display absolute text-4xl text-accent-2">10</span>
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
          Kick-off <span className="text-accent">{value}%</span>
        </p>
        <p className="label mt-2">Press any key to skip</p>
      </div>
    </div>
  );
}
