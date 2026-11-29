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
import Marquee from './components/Marquee';
import ScrollStory from './components/ScrollStory';
import HonoursSummary from './components/HonoursSummary';
import VisualLog from './components/VisualLog';
import SplitEditorial from './components/SplitEditorial';
import Commentary from './components/Commentary';
import Eras from './components/Eras';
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

    // Section titles: clip reveal + rise on scroll.
    const titles = gsap.utils.toArray('main section h2.display');
    const reveals = titles.map((el) =>
      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)', yPercent: 30 },
        {
          clipPath: 'inset(0 0 0% 0)',
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      ),
    );

    // Recalculate pinned sections once fonts and images (e.g. optional photos) have loaded,
    // so pin spacing matches the final layout (no stray empty space at the end of the page).
    // Debounced: fonts.ready and load usually fire close together, so this is one refresh.
    let refreshTimer;
    const refresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('load', refresh);
      reveals.forEach((t) => t.kill());
      document.removeEventListener('click', onClick);
      lenis.off('scroll', ScrollTrigger.update);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-surface text-fg">
      <Nav />
      <main>
        <Hero ready={!loading} />
        {/* slides over the pinned hero */}
        <div className="slide-panel relative z-10 rounded-t-[2rem] bg-surface sm:rounded-t-[3rem]">
          <Marquee />
          <HonoursSummary />
          <ScrollStory />
          <CareerTelemetry />
          <Marquee reverse outline />
          <TrophyTimeline />
          <ShotMap />
          <VisualLog />
          <Eras />
          <SplitEditorial />
          <Commentary />
          <Closing />
        </div>
      </main>
      <Footer />
      {loading && <Loader onDone={done} />}
    </div>
  );
}
