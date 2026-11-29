import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { leagueSeasons, clubTotals, international, notShown, STATS_AS_OF } from '../data/messi';
import { prefersReducedMotion } from '../lib/motion';

gsap.registerPlugin(ScrollTrigger);

const MAX = Math.max(...leagueSeasons.map((s) => s.goals));
const CLUB_STYLE = {
  Barcelona: 'bg-blau',
  'Paris Saint-Germain': 'bg-blau-2',
  'Inter Miami': 'bg-blau-3',
};

function describe(s) {
  const apps = s.apps == null ? 'appearances not verified' : `${s.apps} appearances`;
  return `${s.season}, ${s.club}, ${s.league}: ${s.goals} league goals, ${apps}`;
}

/** Count-up number (pattern from the base's stat counters). */
function Counter({ value }) {
  const el = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const o = { v: 0 };
    const t = gsap.to(o, {
      v: value,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: { trigger: el.current, start: 'top 90%', once: true },
      onUpdate: () => {
        if (el.current) el.current.textContent = String(Math.round(o.v));
      },
    });
    return () => t.kill();
  }, [value]);
  return <span ref={el}>{value}</span>;
}

export default function CareerTelemetry() {
  const [active, setActive] = useState(7); // 2011–12
  const [showTable, setShowTable] = useState(false);
  const root = useRef(null);
  const bars = useRef([]);
  const s = leagueSeasons[active];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bar-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.03,
          scrollTrigger: { trigger: '.bar-chart', start: 'top 80%', once: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    let next = null;
    if (step) next = Math.min(leagueSeasons.length - 1, Math.max(0, active + step));
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = leagueSeasons.length - 1;
    if (next != null) {
      e.preventDefault();
      setActive(next);
      bars.current[next]?.focus();
    }
  };

  return (
    <section id="career" ref={root} aria-labelledby="career-title" className="surface-blau scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">01 // Career telemetry</p>
        <h2 id="career-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          Goals, season <span className="text-accent">by season</span>
        </h2>
        <p className="body-text mt-4">
          League goals per season for Barcelona, Paris Saint-Germain and Inter Miami. Each number is matched in at least
          two sources. Stats as of {STATS_AS_OF}.
        </p>

        {/* readout */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_18rem]">
          <div className="surface-light min-w-0 p-4 sm:p-6">
            <div
              className="bar-chart flex h-64 items-end gap-[3px] sm:h-80 sm:gap-1.5"
              role="group"
              aria-label="League goals per season. Use the arrow keys to move between seasons."
              onKeyDown={onKeyDown}
            >
              {leagueSeasons.map((x, i) => {
                const on = i === active;
                return (
                  <button
                    key={x.season}
                    ref={(el) => (bars.current[i] = el)}
                    type="button"
                    tabIndex={on ? 0 : -1}
                    aria-pressed={on}
                    aria-label={describe(x)}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="group relative flex h-full min-w-0 flex-1 items-end"
                  >
                    <span
                      className={`bar-fill block w-full origin-bottom ${on ? 'bg-grana' : `${CLUB_STYLE[x.club]} group-hover:opacity-80`}`}
                      style={{ height: `${Math.max(2, (x.goals / MAX) * 100)}%` }}
                    />
                    {on && <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-fg" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
            {/* axis labels sit under their exact bar (same flex layout as the bars) */}
            <div className="mt-3 flex gap-[3px] font-mono text-[10px] text-muted sm:gap-1.5" aria-hidden="true">
              {leagueSeasons.map((x, i) => {
                const first = i === 0;
                const last = i === leagueSeasons.length - 1;
                const mid = x.season === '2012–13' || x.season === '2021–22';
                return (
                  <span key={x.season} className="relative h-4 min-w-0 flex-1">
                    {(first || last || mid) && (
                      <span
                        className={`absolute top-0 whitespace-nowrap ${first ? 'left-0' : last ? 'right-0' : 'left-1/2 hidden -translate-x-1/2 sm:inline'}`}
                      >
                        {x.season}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
            <ul className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-muted">
              {Object.entries(CLUB_STYLE).map(([club, cls]) => (
                <li key={club} className="flex items-center gap-2">
                  <span className={`h-3 w-3 ${cls}`} aria-hidden="true" /> {club}
                </li>
              ))}
              <li className="flex items-center gap-2">
                <span className="h-3 w-3 bg-grana" aria-hidden="true" /> Selected season
              </li>
            </ul>
          </div>

          <div className="surface-light p-5" aria-live="polite">
            <p className="label">Readout</p>
            <p className="display mt-3 text-5xl text-accent-2">{s.season}</p>
            <p className="mt-1 font-mono text-sm text-fg">
              {s.club} · {s.league}
            </p>
            <dl className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <dt className="label">League goals</dt>
                <dd className="display mt-1 text-6xl text-fg">{s.goals}</dd>
              </div>
              <div>
                <dt className="label">Apps</dt>
                <dd className="display mt-1 text-6xl text-fg">{s.apps ?? '—'}</dd>
              </div>
            </dl>
            {s.apps == null && <p className="mt-2 font-mono text-[11px] text-muted">Appearances not verified in two sources.</p>}
          </div>
        </div>

        <button type="button" className="chip-btn mt-5" aria-pressed={showTable} onClick={() => setShowTable((v) => !v)}>
          {showTable ? 'Hide table' : 'Show as table'}
        </button>
        {showTable && (
          <div className="surface-light mt-4 overflow-x-auto">
            <table className="w-full min-w-[30rem] text-left font-mono text-sm">
              <caption className="sr-only">League appearances and goals per season</caption>
              <thead className="bg-card-2 text-muted">
                <tr>
                  {['Season', 'Club', 'League', 'Apps', 'Goals'].map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leagueSeasons.map((x) => (
                  <tr key={x.season} className="border-t border-line">
                    <th scope="row" className="px-3 py-2 font-normal text-fg">
                      {x.season}
                    </th>
                    <td className="px-3 py-2">{x.club}</td>
                    <td className="px-3 py-2">{x.league}</td>
                    <td className="px-3 py-2">{x.apps ?? '—'}</td>
                    <td className="px-3 py-2 text-accent">{x.goals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* totals */}
        <h3 className="label mt-16">All competitions</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...clubTotals,
            { label: 'Argentina · senior team', detail: `${international.span}, last match ${international.last}`, goals: international.goals, apps: international.caps },
          ].map((c) => (
            <li key={c.label} className="border-t-2 border-accent bg-card p-5">
              <p className="font-mono text-sm text-fg">{c.label}</p>
              <p className="display mt-3 text-7xl text-accent">
                <Counter value={c.goals} />
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                {c.apps == null ? 'goals (appearances not verified in two sources)' : `goals in ${c.apps} games`} · {c.detail}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8 border border-dashed border-line p-4">
          <p className="label">Not shown, on purpose</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
            {notShown.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
