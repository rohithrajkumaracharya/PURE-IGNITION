import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToElement: (id: string) => void;
  scrollToY: (y: number, immediate?: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToElement: (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  },
  scrollToY: (y, immediate) => {
    window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' });
  },
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.088,
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      prevent: (node) =>
        Boolean(node.closest('dialog, [data-lenis-prevent], .overflow-y-auto')),
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Intercept hash anchor links so every nav jump glides cleanly through Lenis
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el, { offset: id === 'top' ? 0 : -56 });
    };

    document.addEventListener('click', onDocumentClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onDocumentClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: id === 'top' ? 0 : -56 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToY = (y: number, immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, { immediate });
    } else {
      window.scrollTo({ top: y, behavior: immediate ? 'instant' : 'smooth' });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollToElement, scrollToY }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
