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

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export default function ShotMap() {
  const shots = useMemo(makeShots, []);
  const [filter, setFilter] = useState('all');
  const [aim, setAim] = useState({ x: W / 2, y: 20 });
  const [taken, setTaken] = useState(null);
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

  const draw = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const cw = c.clientWidth;
    const ch = c.clientHeight;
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
      setTaken(aim);
    }
  };

  const dist = taken ? Math.hypot(taken.x - W / 2, taken.y) : null;
  // Angle the goal mouth subtends from the shot position (real geometry).
  const angle = taken
    ? (Math.abs(Math.atan2(taken.x - (W / 2 - GOAL_W / 2), taken.y) - Math.atan2(taken.x - (W / 2 + GOAL_W / 2), taken.y)) * 180) / Math.PI
    : null;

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
        <p className="mt-4 max-w-2xl text-muted">
          A generated set of 60 shots, drawn on a real-size half pitch, to play with the idea of a shot map. Then take your
          own: click the pitch, or focus it and aim with the arrow keys (Shift for bigger steps), Enter to shoot.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_18rem]">
          <div ref={wrap} className="min-w-0">
            <canvas
              ref={canvas}
              tabIndex={0}
              role="img"
              aria-label={`Illustrative shot map: ${visible.length} shots shown, ${goals} goals. Arrow keys aim, Enter shoots.`}
              onKeyDown={onKeyDown}
              onMouseMove={(e) => setAim(toPitch(e))}
              onClick={(e) => setTaken(toPitch(e))}
              className="block aspect-[68/54] w-full cursor-crosshair"
            />
          </div>
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter illustrative shots">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className="chip-btn" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
            <button type="button" className="chip-btn" onClick={replay}>
              Replay shots
            </button>
            <dl className="border border-line bg-card p-4 font-mono text-sm" aria-live="polite">
              <div className="flex justify-between">
                <dt className="text-muted">Shots shown</dt>
                <dd>{visible.length}</dd>
              </div>
              <div className="mt-1 flex justify-between">
                <dt className="text-muted">Goals (illustrative)</dt>
                <dd className="text-accent">{goals}</dd>
              </div>
              <div className="mt-4 border-t border-line pt-3">
                <dt className="label">Your shot</dt>
                <dd className="mt-2 text-fg">
                  {taken ? `${dist.toFixed(1)} m from goal centre · ${angle.toFixed(0)}° goal angle` : 'Click the pitch or press Enter'}
                </dd>
              </div>
            </dl>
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
          </div>
        </div>
      </div>
    </section>
  );
}
