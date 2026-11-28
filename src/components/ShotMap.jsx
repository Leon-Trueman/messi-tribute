import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

// Abstract shot map on Canvas. ALL SHOT DATA HERE IS ILLUSTRATIVE (generated), NOT REAL MATCH DATA.
// The pitch geometry (box sizes, goal width) is real; the "your shot" readout is plain geometry.

const W = 68; // pitch width (m)
const D = 52.5; // half-pitch depth (m)
const BOX_W = 40.32;
const BOX_D = 16.5;
const SIX_W = 18.32;
const SIX_D = 5.5;
const GOAL_W = 7.32;

// Small seeded PRNG so the illustrative set is the same on every visit.
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeShots() {
  const rnd = mulberry32(10);
  const shots = [];
  for (let i = 0; i < 60; i++) {
    const inside = rnd() < 0.7;
    const y = inside ? 3 + rnd() * (BOX_D - 3) : BOX_D + rnd() * 14;
    const spread = inside ? BOX_W * 0.42 : BOX_W * 0.5;
    const x = W / 2 + (rnd() * 2 - 1) * spread * (0.4 + y / 40);
    const dist = Math.hypot(x - W / 2, y);
    const r = rnd();
    const outcome = r < Math.max(0.08, 0.42 - dist / 60) ? 'goal' : r < 0.62 ? 'saved' : 'off';
    shots.push({ x, y, outcome, inside: y <= BOX_D && Math.abs(x - W / 2) <= BOX_W / 2 });
  }
  return shots;
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'inside', label: 'Inside box' },
  { id: 'outside', label: 'Outside box' },
  { id: 'goal', label: 'Goals only' },
];

// Your shot's result is SIMULATED from the goal angle (wider angle = better chance), for play only.
function goalAngle(p) {
  return (Math.abs(Math.atan2(p.x - (W / 2 - GOAL_W / 2), p.y) - Math.atan2(p.x - (W / 2 + GOAL_W / 2), p.y)) * 180) / Math.PI;
}
function simulate(p) {
  const chance = Math.min(0.85, Math.max(0.03, (goalAngle(p) / 40) ** 2 * 0.85));
  const r = Math.random();
  return r < chance ? 'goal' : r < chance + (1 - chance) * 0.55 ? 'saved' : 'wide';
}

const RESULT = {
  goal: { text: 'Goal!', cls: 'bg-grana text-gold' },
  saved: { text: 'Saved', cls: 'bg-ink text-paper' },
  wide: { text: 'Wide', cls: 'bg-paper text-ink border-r-2 border-ink' },
};

// Faint pitch-line motif behind the scoreboard (penalty box, six-yard box, arc, centre circle).
function PitchLines({ className }) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x="40" y="-1" width="120" height="50" />
      <rect x="72" y="-1" width="56" height="17" />
      <path d="M78 49 A30 30 0 0 0 122 49" />
      <circle cx="100" cy="150" r="32" />
    </svg>
  );
}

// Thin gold ring: goal conversion of the shots shown.
function ConversionRing({ value }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeDasharray={`${c * value} ${c}`} />
    </svg>
  );
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export default function ShotMap() {
  const shots = useMemo(makeShots, []);
  const [filter, setFilter] = useState('all');
  const [aim, setAim] = useState({ x: W / 2, y: 20 });
  const [taken, setTaken] = useState(null);
  const [tally, setTally] = useState({ shots: 0, goals: 0 });
  const canvas = useRef(null);
  const wrap = useRef(null);
  const progress = useRef(1); // 0..1 replay progress
  const raf = useRef(0);

  const visible = useMemo(
    () =>
      shots.filter((s) =>
        filter === 'all' ? true : filter === 'inside' ? s.inside : filter === 'outside' ? !s.inside : s.outcome === 'goal',
      ),
    [shots, filter],
  );
  const goals = visible.filter((s) => s.outcome === 'goal').length;
  const conversion = visible.length ? goals / visible.length : 0;

  const shoot = useCallback((p) => {
    const result = simulate(p);
    setTaken({ ...p, result });
    setTally((t) => ({ shots: t.shots + 1, goals: t.goals + (result === 'goal' ? 1 : 0) }));
  }, []);

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const cw = c.clientWidth;
    const ch = c.clientHeight;
    if (cw < 60 || ch < 60) return; // not laid out yet (the ResizeObserver redraws once it is)
    if (c.width !== Math.round(cw * dpr)) {
      c.width = Math.round(cw * dpr);
      c.height = Math.round(ch * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const pad = 12;
    const s = Math.min((cw - pad * 2) / W, (ch - pad * 2) / D);
    const ox = (cw - W * s) / 2;
    const oy = pad;
    const P = (x, y) => [ox + x * s, oy + y * s];

    const blau = cssVar('--color-accent'); // goals
    const pale = cssVar('--color-muted'); // saved / off target
    const chalk = cssVar('--color-fg'); // goal mouth
    const line = `${cssVar('--color-muted')}66`; // pitch lines
    const gold = cssVar('--color-accent-2'); // aim + your shot (grana)
    const night2 = cssVar('--color-card'); // pitch

    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = night2;
    ctx.fillRect(...P(0, 0), W * s, D * s);

    // pitch lines (real dimensions)
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(...P(0, 0), W * s, D * s);
    ctx.strokeRect(...P((W - BOX_W) / 2, 0), BOX_W * s, BOX_D * s);
    ctx.strokeRect(...P((W - SIX_W) / 2, 0), SIX_W * s, SIX_D * s);
    ctx.beginPath();
    ctx.arc(...P(W / 2, 11), 9.15 * s, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(...P(W / 2, D), 9.15 * s, Math.PI, 2 * Math.PI);
    ctx.stroke();
    ctx.strokeStyle = chalk;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(...P((W - GOAL_W) / 2, 0));
    ctx.lineTo(...P((W + GOAL_W) / 2, 0));
    ctx.stroke();

    // illustrative shots
    const n = Math.ceil(visible.length * progress.current);
    visible.slice(0, n).forEach((sh, i) => {
      const [x, y] = P(sh.x, sh.y);
      const fresh = progress.current < 1 && i >= n - 3;
      if (sh.outcome === 'goal') {
        ctx.strokeStyle = fresh ? gold : `${blau}88`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(...P(W / 2 + (sh.x - W / 2) * 0.08, 0));
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, sh.outcome === 'goal' ? 5 : 3.5, 0, Math.PI * 2);
      if (sh.outcome === 'goal') {
        ctx.fillStyle = blau;
        ctx.fill();
      } else {
        ctx.strokeStyle = sh.outcome === 'saved' ? pale : `${pale}66`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    // aim + taken shot
    const [ax, ay] = P(aim.x, aim.y);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ax - 9, ay);
    ctx.lineTo(ax + 9, ay);
    ctx.moveTo(ax, ay - 9);
    ctx.lineTo(ax, ay + 9);
    ctx.stroke();
    if (taken) {
      const [tx, ty] = P(taken.x, taken.y);
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(...P(W / 2, 0));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(tx, ty, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [visible, aim, taken]);

  // redraw on change + resize
  useEffect(() => {
    draw();
    const ro = new ResizeObserver(() => draw());
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [draw]);

  const replay = () => {
    cancelAnimationFrame(raf.current);
    if (prefersReducedMotion()) {
      progress.current = 1;
      draw();
      return;
    }
    const start = performance.now();
    const tick = (t) => {
      progress.current = Math.min(1, (t - start) / 1600);
      draw();
      if (progress.current < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const toPitch = (e) => {
    const c = canvas.current;
    const r = c.getBoundingClientRect();
    const pad = 12;
    const s = Math.min((r.width - pad * 2) / W, (r.height - pad * 2) / D);
    const ox = (r.width - W * s) / 2;
    const x = Math.min(W, Math.max(0, (e.clientX - r.left - ox) / s));
    const y = Math.min(D, Math.max(0.5, (e.clientY - r.top - pad) / s));
    return { x, y };
  };

  const onKeyDown = (e) => {
    const step = e.shiftKey ? 5 : 1;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (moves[e.key]) {
      e.preventDefault();
      const [dx, dy] = moves[e.key];
      setAim((a) => ({ x: Math.min(W, Math.max(0, a.x + dx)), y: Math.min(D, Math.max(0.5, a.y + dy)) }));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      shoot(aim);
    }
  };

  const dist = taken ? Math.hypot(taken.x - W / 2, taken.y) : null;
  // Angle the goal mouth subtends from the shot position (real geometry).
  const angle = taken ? goalAngle(taken) : null;

  return (
    <section id="shotmap" aria-labelledby="shotmap-title" className="scroll-mt-16 border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <p className="label">03 // Interactive</p>
        <h2 id="shotmap-title" className="display mt-3 text-6xl text-fg sm:text-8xl">
          Abstract <span className="text-accent">shot map</span>
        </h2>
        <p className="mt-4 inline-flex items-center gap-2 border border-accent-2 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-accent-2">
          Illustrative data · not real match data
        </p>
        <p className="body-text mt-4">
          A generated set of 60 shots, drawn on a real-size half pitch, to play with the idea of a shot map. Then take your
          own: aim on the pitch and shoot. The result of your shot is simulated from the goal angle.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div ref={wrap} className="min-w-0">
            <canvas
              ref={canvas}
              tabIndex={0}
              role="img"
              aria-label={`Illustrative shot map: ${visible.length} shots shown, ${goals} goals. Arrow keys aim, Enter or Space shoots.`}
              onKeyDown={onKeyDown}
              onMouseMove={(e) => setAim(toPitch(e))}
              onClick={(e) => shoot(toPitch(e))}
              className="block aspect-[68/54] w-full cursor-crosshair border-2 border-ink"
            />
            {/* only the controls that really work */}
            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-fg">
              <div className="flex flex-wrap items-center gap-1.5">
                <dt className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Aim</dt>
                <dd className="flex flex-wrap items-center gap-1.5">
                  mouse or
                  <kbd aria-label="Left arrow">←</kbd>
                  <kbd aria-label="Up arrow">↑</kbd>
                  <kbd aria-label="Down arrow">↓</kbd>
                  <kbd aria-label="Right arrow">→</kbd>
                  , hold <kbd>Shift</kbd> for 5 m steps
                </dd>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <dt className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Shoot</dt>
                <dd className="flex flex-wrap items-center gap-1.5">
                  click or <kbd>Enter</kbd> / <kbd>Space</kbd>
                </dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0 space-y-6">
            {/* scoreboard tabs */}
            <div className="sb-tabs" role="group" aria-label="Filter illustrative shots">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className="sb-tab" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>

            {/* scoreboard strip */}
            <div className="sb-strip-wrap">
              <div className="sb-strip surface-blau relative overflow-hidden bg-surface py-4 pr-14 pl-5 text-fg">
                <PitchLines className="pointer-events-none absolute inset-0 h-full w-full text-paper/15" />
                <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  Illustrative · {FILTERS.find((f) => f.id === filter).label}
                </p>
                <dl className="relative mt-2 flex items-end gap-6">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Shots shown</dt>
                    <dd className="display text-7xl leading-none tabular-nums">{visible.length}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Goals</dt>
                    <dd className="display text-7xl leading-none tabular-nums text-accent">{goals}</dd>
                  </div>
                  <div className="ml-auto flex flex-col items-center">
                    <dt className="order-2 mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Conv.</dt>
                    <dd className="relative order-1">
                      <ConversionRing value={conversion} />
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-xs text-fg">
                        {Math.round(conversion * 100)}%
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* lower third: your shot */}
            <div aria-live="polite">
              {taken ? (
                <div key={tally.shots} className="lower-third flex items-stretch border-2 border-ink bg-paper text-ink">
                  <p className={`lt-badge display flex min-w-[7rem] items-center justify-center px-3 text-4xl ${RESULT[taken.result].cls}`}>
                    {RESULT[taken.result].text}
                  </p>
                  <div className="min-w-0 flex-1 border-l-4 border-grana px-4 py-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-grana">Your shot</p>
                    <p className="mt-1 font-mono text-sm text-ink">
                      {dist.toFixed(1)} m · {angle.toFixed(0)}° <span className="text-muted">approx.</span>
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      Your goals: <span className="text-ink">{tally.goals} / {tally.shots}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 border-2 border-ink bg-paper py-4 pr-4 text-ink">
                  <span className="ml-4 h-3 w-3 bg-grana ready-blink" aria-hidden="true" />
                  <p className="ready-blink-soft font-mono text-sm uppercase tracking-[0.25em]">Ready</p>
                  <p className="ml-auto font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Your shot</p>
                </div>
              )}
            </div>

            <div className="flex items-end justify-between gap-4">
              <ul className="space-y-1 font-mono text-xs text-muted">
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" /> Goal
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full border border-muted" aria-hidden="true" /> Saved / off target
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-2" aria-hidden="true" /> Your shot
                </li>
              </ul>
              <button type="button" className="sb-btn" onClick={replay}>
                Replay shots
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
