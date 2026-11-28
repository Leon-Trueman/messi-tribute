import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { teamTrophies, individualAwards, TEAM_TYPES, AWARD_TYPES, honoursNotShown } from '../data/messi';

const TABS = [
  { id: 'team', label: 'Team trophies', items: teamTrophies, types: TEAM_TYPES },
  { id: 'award', label: 'Individual awards', items: individualAwards, types: AWARD_TYPES },
];

const DOT = {
  // team
  league: 'bg-accent-2',
  cup: 'bg-fg',
  ucl: 'bg-accent',
  intlclub: 'bg-muted',
  mls: 'bg-fg',
  argentina: 'bg-blau-3',
  // awards
  ballon: 'bg-grana',
  fifa: 'bg-blau',
  goldenshoe: 'bg-accent',
  pichichi: 'bg-accent-2',
  laureus: 'bg-fg',
  uefa: 'bg-accent',
  tournament: 'bg-blau-2',
  iffhs: 'bg-muted',
};

export default function TrophyTimeline() {
  const [tab, setTab] = useState('team');
  const [filter, setFilter] = useState('all');
  const reduce = useReducedMotion();
  const tabRefs = useRef([]);
  const current = TABS.find((t) => t.id === tab);

  const counts = useMemo(() => {
    const c = {};
    for (const x of current.items) c[x.type] = (c[x.type] || 0) + 1;
    return c;
  }, [current]);

  const years = useMemo(() => {
    const map = new Map();
    for (const x of current.items.filter((x) => filter === 'all' || x.type === filter)) {
      if (!map.has(x.year)) map.set(x.year, []);
      map.get(x.year).push(x);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [current, filter]);

  const selectTab = (i) => {
    setTab(TABS[i].id);
    setFilter('all');
    tabRefs.current[i]?.focus();
  };

  const onTabKey = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab((i + (e.key === 'ArrowRight' ? 1 : -1) + TABS.length) % TABS.length);
    }
  };

  return (
    <section id="trophies" aria-labelledby="trophies-title" className="scroll-mt-16 bg-surface py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">02 // Honours timeline</p>
        <h2 id="trophies-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          The <span className="text-accent">silverware</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Team trophies (club and national team) and individual awards, by the year they were won (season end year for
          leagues). Every item is confirmed by at least two sources.
        </p>

        {/* tabs */}
        <div role="tablist" aria-label="Honours type" className="mt-8 flex flex-wrap gap-2" onKeyDown={onTabKey}>
          {TABS.map((t, i) => {
            const on = t.id === tab;
            return (
              <button
                key={t.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls="honours-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => selectTab(i)}
                className={`display px-5 py-3 text-2xl transition-colors duration-150 sm:text-3xl ${
                  on ? 'bg-blau text-paper' : 'border border-line bg-surface text-muted hover:border-blau hover:text-blau'
                }`}
              >
                {t.label} <span className={on ? 'text-gold' : 'text-muted'}>{t.items.length}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="honours-panel" aria-labelledby={`tab-${tab}`}>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={`Filter ${current.label.toLowerCase()}`}>
            <button type="button" className="chip-btn" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              All · {current.items.length}
            </button>
            {Object.entries(current.types).map(([k, label]) => (
              <button key={k} type="button" className="chip-btn" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {label} · {counts[k] || 0}
              </button>
            ))}
          </div>

          <ol className="relative mt-10 border-l border-line pl-6 sm:pl-10" aria-live="polite">
            {years.map(([year, items]) => (
              <motion.li
                key={`${tab}-${filter}-${year}`}
                className="relative pb-8 last:pb-0"
                initial={reduce ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border-2 border-surface bg-accent sm:-left-[2.85rem]"
                  aria-hidden="true"
                />
                <p className="display text-4xl text-fg sm:text-5xl">{year}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {items.map((x) => (
                    <li key={`${x.type}-${x.label}-${x.when}`} className="flex items-center gap-2 border border-line bg-card px-3 py-1.5 text-sm">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[x.type]}`} aria-hidden="true" />
                      <span className="text-fg">{x.label}</span>
                      {x.when !== String(x.year) && <span className="font-mono text-xs text-muted">{x.when}</span>}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-10 border border-dashed border-line p-4">
          <p className="label">Honours not shown, on purpose</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {honoursNotShown.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
