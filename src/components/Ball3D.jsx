import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** Static vector ball: shown until three.js is ready, and as the fallback without WebGL. */
function FallbackBall() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 m-auto h-[70%] w-[70%]" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="78" className="fill-paper" />
      <polygon points="100,62 136,88 122,130 78,130 64,88" className="fill-blau" />
      <polygon points="40,112 58,100 66,122 52,140 36,132" className="fill-grana" />
      <polygon points="160,112 142,100 134,122 148,140 164,132" className="fill-grana" />
      <g className="fill-none stroke-ink" strokeWidth="2" strokeOpacity="0.6">
        <polygon points="100,62 136,88 122,130 78,130 64,88" />
        <path d="M100 62 L100 24 M136 88 L172 76 M122 130 L144 162 M78 130 L56 162 M64 88 L28 76" />
      </g>
      <circle cx="100" cy="100" r="96" className="fill-none stroke-paper" strokeWidth="1.5" strokeOpacity="0.8" />
    </svg>
  );
}

/**
 * Interactive 3D ball. three.js is imported on the visitor's first interaction (or after 6 s), while
 * the hero is near the viewport, so it never competes with the first load. Static SVG until then,
 * and as the fallback without WebGL.
 */
export default function Ball3D({ className = '' }) {
  const host = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || !hasWebGL()) return;
    let cleanup;
    let cancelled = false;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));

    const start = () =>
      import('../three/ballScene.js')
        .then(({ mount }) => {
          if (cancelled) return;
          cleanup = mount(el, {
            reduced: prefersReducedMotion(),
            colors: {
              white: cssVar('--color-paper'),
              ink: cssVar('--color-ink'),
              blau: cssVar('--color-blau'),
              grana: cssVar('--color-grana'),
            },
          });
          setReady(true);
        })
        .catch(() => {
          /* keep the static fallback */
        });

    // Load three.js on the first interaction (or after a few idle seconds), and only while the
    // hero is near the viewport. Until then the static SVG ball is shown.
    const EVENTS = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'];
    let near = false;
    let wanted = false;
    let started = false;
    const go = () => {
      if (started || cancelled || !near || !wanted) return;
      started = true;
      idle(start, { timeout: 1500 });
    };
    const onInteract = () => {
      wanted = true;
      EVENTS.forEach((e) => window.removeEventListener(e, onInteract));
      go();
    };
    EVENTS.forEach((e) => window.addEventListener(e, onInteract, { passive: true }));
    const fallback = window.setTimeout(onInteract, 6000);
    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        go();
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      clearTimeout(fallback);
      EVENTS.forEach((e) => window.removeEventListener(e, onInteract));
      io.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <div ref={host} className={className || "relative"} aria-hidden="true">
      {!ready && <FallbackBall />}
    </div>
  );
}
