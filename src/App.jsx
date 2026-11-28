import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './components/Loader';
import Nav from './components/Nav';
import Hero from './components/Hero';
import CareerTelemetry from './components/CareerTelemetry';
import TrophyTimeline from './components/TrophyTimeline';
import ShotMap from './components/ShotMap';
import Closing from './components/Closing';
import Footer from './components/Footer';
import { prefersReducedMotion } from './lib/motion';

gsap.registerPlugin(ScrollTrigger);

const LOADER_KEY = 'messi-tribute:loaded';

function shouldShowLoader() {
  try {
    return !prefersReducedMotion() && !sessionStorage.getItem(LOADER_KEY);
  } catch {
    return false;
  }
}

export default function App() {
  const [loading, setLoading] = useState(shouldShowLoader);

  const done = useCallback(() => {
    try {
      sessionStorage.setItem(LOADER_KEY, '1');
    } catch {
      /* private mode */
    }
    setLoading(false);
  }, []);

  // Lenis smooth scroll driven by GSAP's ticker (same wiring as the base). Off with reduced motion.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);

    // Anchor links scroll through Lenis, then move focus to the target for keyboard users.
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const el = id === '#top' ? document.body : document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(id === '#top' ? 0 : el, { offset: id === '#top' ? 0 : -56 });
      history.pushState(null, '', id);
      if (el !== document.body) {
        el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }
    };
    document.addEventListener('click', onClick);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => {
      document.removeEventListener('click', onClick);
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-night text-chalk">
      <Nav />
      <main>
        <Hero ready={!loading} />
        <CareerTelemetry />
        <TrophyTimeline />
        <ShotMap />
        <Closing />
      </main>
      <Footer />
      {loading && <Loader onDone={done} />}
    </div>
  );
}
