import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { IntroCurtain } from './components/IntroCurtain';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { LabPage } from './pages/LabPage';
import { ResearchPage } from './pages/ResearchPage';
import { WorkDetailPage } from './pages/WorkDetailPage';
import { WorksPage } from './pages/WorksPage';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash, key]);

  return null;
}

function AppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const handleRevealStart = useCallback(() => {
    setIntroReady(true);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Freeze background page & Lenis smooth scrolling while Quick Nav (⌘K) is open
  useEffect(() => {
    if (paletteOpen) {
      lenisRef.current?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [paletteOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      const inInput = activeTag === 'input' || activeTag === 'textarea';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === '/' && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F7F2] text-[#111111]">
      <IntroCurtain onRevealStart={handleRevealStart} />
      <ScrollManager />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      <Routes>
        <Route
          path="/"
          element={<HomePage introReady={introReady} onOpenSearch={() => setPaletteOpen(true)} />}
        />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:slug" element={<WorkDetailPage />} />
        <Route path="/lab" element={<LabPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="*"
          element={<HomePage introReady={introReady} onOpenSearch={() => setPaletteOpen(true)} />}
        />
      </Routes>

      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
