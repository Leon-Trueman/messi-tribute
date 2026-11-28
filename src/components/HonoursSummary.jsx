import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { summary } from '../data/messi';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

// Every number here is counted from the verified lists in src/data/messi.js.
const MAIN = [
  { value: summary.teamTotal, label: 'Total team trophies', note: 'Club + national team, counted from the verified list' },
  { value: summary.awardTotal, label: 'Total individual awards', note: 'Counted from the awards shown below' },
];
const SMALL = [
  { value: summary.ballon, label: "Ballon d'Or" },
  { value: summary.goldenShoe, label: 'European Golden Shoe' },
  { value: summary.theBest, label: "The Best FIFA Men's Player" },
  { value: summary.pichichi, label: 'Pichichi' },
];

/** Count-up from 0 when scrolled into view. Reduced motion: the final number, no animation. */
function CountUp({ value }) {
  const el = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion() || !el.current) return;
    const o = { v: 0 };
    el.current.textContent = '0';
    const t = gsap.to(o, {
      v: value,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el.current, start: 'top 92%', once: true },
      onUpdate: () => {
        if (el.current) el.current.textContent = String(Math.round(o.v));
      },
    });
    return () => {
      t.kill();
      if (el.current) el.current.textContent = String(value);
    };
  }, [value]);
  return <span ref={el}>{value}</span>;
}

export default function HonoursSummary() {
  return (
    <section aria-labelledby="summary-title" className="border-b border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">Honours at a glance</p>
        <h2 id="summary-title" className="sr-only">
          Honours at a glance
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {MAIN.map((c, i) => (
            <li key={c.label} className={`relative overflow-hidden border border-line bg-night-2 p-6 sm:p-8 ${i === 0 ? 'border-t-4 border-t-blau-light' : 'border-t-4 border-t-grana-light'}`}>
              <p className="font-mono text-sm uppercase tracking-[0.15em] text-chalk">{c.label}</p>
              <p className={`display mt-4 text-8xl sm:text-9xl ${i === 0 ? 'text-blau-light' : 'text-grana-light'}`}>
                <CountUp value={c.value} />
              </p>
              <p className="mt-3 font-mono text-xs text-mute">{c.note}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SMALL.map((c) => (
            <li key={c.label} className="border border-line bg-night-2 p-5">
              <p className="display text-6xl text-gold">
                <CountUp value={c.value} />
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-chalk">{c.label}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-mono text-xs text-mute">
          Only honours confirmed by at least two sources are counted. Not counted, for example: Supercopa de España titles
          (sources disagree). See the full list below and the method in the README.
        </p>
      </div>
    </section>
  );
}
