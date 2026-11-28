import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const WORDS = ['Barcelona', 'Paris', 'Miami', 'Argentina', '10'];

/**
 * Text-only marquee (no logos). Two copies loop with a CSS animation; scroll velocity adds a
 * skew. Reduced motion: static, no animation, no skew. Decorative, hidden from screen readers.
 */
export default function Marquee({ reverse = false, outline = false }) {
  const track = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const skew = gsap.quickTo(track.current, 'skewX', { duration: 0.4, ease: 'power3' });
    const st = ScrollTrigger.create({
      onUpdate: (self) => skew(gsap.utils.clamp(-8, 8, self.getVelocity() / -300)),
    });
    return () => st.kill();
  }, []);

  const text = (
    <span className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className={`display px-4 text-6xl sm:px-6 sm:text-8xl ${outline ? 'outline-accent-2' : 'text-fg'}`}>{w}</span>
          <span className={`display text-4xl sm:text-6xl text-accent`}>·</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee relative overflow-hidden border-y border-line py-5 ${outline ? 'bg-surface' : 'surface-blau'}`} aria-hidden="true">
      <div ref={track} className={`marquee-track flex w-max ${reverse ? 'marquee-reverse' : ''}`}>
        {text}
        {text}
      </div>
    </div>
  );
}
