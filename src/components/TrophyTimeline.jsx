import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { trophies, TROPHY_TYPES } from '../data/messi';

const DOT = {
  ballon: 'bg-gold',
  worldcup: 'bg-gold',
  copa: 'bg-blau-light',
  ucl: 'bg-chalk',
  league: 'bg-grana-light',
  mls: 'bg-mute',
};

export default function TrophyTimeline() {
  const [filter, setFilter] = useState('all');
  const reduce = useReducedMotion();

  const years = useMemo(() => {
    const list = trophies.filter((t) => filter === 'all' || t.type === filter);
    const map = new Map();
    for (const t of list) {
      if (!map.has(t.year)) map.set(t.year, []);
      map.get(t.year).push(t);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filter]);

  const counts = useMemo(() => {
    const c = {};
    for (const t of trophies) c[t.type] = (c[t.type] || 0) + 1;
    return c;
  }, []);

  return (
    <section id="trophies" aria-labelledby="trophies-title" className="scroll-mt-16 border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">02 // Trophy timeline</p>
        <h2 id="trophies-title" className="display mt-3 text-6xl text-chalk sm:text-8xl">
          The <span className="text-blau-light">silverware</span>
        </h2>
        <p className="mt-4 max-w-2xl text-mute">
          Ballon d&apos;Or, World Cup, Copa América, league titles, Champions League and Inter Miami honours, by the year
          the trophy was won (season end year for leagues).
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter trophies">
          <button type="button" className="chip-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All · {trophies.length}
          </button>
          {Object.entries(TROPHY_TYPES).map(([k, label]) => (
            <button key={k} type="button" className="chip-btn" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {label} · {counts[k]}
            </button>
          ))}
        </div>

        <ol className="relative mt-10 border-l border-line pl-6 sm:pl-10" aria-live="polite">
          {years.map(([year, items]) => (
            <motion.li
              key={`${filter}-${year}`}
              className="relative pb-8 last:pb-0"
              initial={reduce ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border-2 border-night bg-blau-light sm:-left-[2.85rem]" aria-hidden="true" />
              <p className="display text-4xl text-chalk sm:text-5xl">{year}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {items.map((t) => (
                  <li key={`${t.type}-${t.when}`} className="flex items-center gap-2 border border-line bg-night-2 px-3 py-1.5 text-sm">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[t.type]}`} aria-hidden="true" />
                    <span className="text-chalk">{t.label}</span>
                    {t.when !== String(t.year) && <span className="font-mono text-xs text-mute">{t.when}</span>}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
