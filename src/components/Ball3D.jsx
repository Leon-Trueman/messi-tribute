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
      <circle cx="100" cy="100" r="78" className="fill-chalk" />
      <g className="fill-none stroke-night" strokeWidth="2" strokeOpacity="0.55">
        <polygon points="100,62 136,88 122,130 78,130 64,88" />
        <path d="M100 62 L100 24 M136 88 L172 76 M122 130 L144 162 M78 130 L56 162 M64 88 L28 76" />
      </g>
      <circle cx="100" cy="100" r="96" className="fill-none stroke-sky" strokeWidth="1.5" strokeOpacity="0.5" />
    </svg>
  );
}

/**
 * Interactive 3D ball. three.js is imported only when the element is near the viewport and the
 * browser is idle, so it never blocks the first paint. Falls back to a static SVG without WebGL.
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
            colors: { chalk: cssVar('--color-chalk'), night: cssVar('--color-night'), sky: cssVar('--color-sky') },
          });
          setReady(true);
        })
        .catch(() => {
          /* keep the static fallback */
        });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          idle(start, { timeout: 2000 });
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => {
      cancelled = true;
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
