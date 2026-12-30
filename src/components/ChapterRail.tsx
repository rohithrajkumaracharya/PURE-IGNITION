import { useEffect, useState } from 'react';
import type { TranslationBundle } from '../data/translations';
import {
  PAGE_CHAPTERS,
  computePageScrollPercent,
  getActiveChapterIndex,
} from '../utils/scrollChoreography';
import { useSmoothScroll } from './SmoothScroll';

interface ChapterRailProps {
  t: TranslationBundle;
}

/**
 * Fixed right-edge vertical chapter progress rail inspired by cinematic scroll-story sites.
 * Displays live page scroll percentage (0%-100%) and active chapter dot navigation on lg+.
 */
export function ChapterRail({ t }: ChapterRailProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollToElement } = useSmoothScroll();

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const pct = computePageScrollPercent(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setScrollPercent(pct);

      const tops = PAGE_CHAPTERS.map((ch) => {
        const el = document.getElementById(ch.id);
        return el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      });
      const triggerY = window.innerHeight * 0.36;
      setActiveIndex(getActiveChapterIndex(tops, triggerY));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <aside
      aria-label="Page chapters"
      className="hidden xl:flex fixed right-3.5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3.5 pointer-events-none"
    >
      <div className="rounded-sm border border-[rgba(245,242,235,0.22)] bg-[#0B0B0D]/92 backdrop-blur-md px-2 py-1 text-[10px] font-mono tabular-nums text-[#F5F2EB] shadow-lg">
        {scrollPercent}%
      </div>

      <nav className="flex flex-col items-end gap-3 pointer-events-auto">
        {PAGE_CHAPTERS.map((chapter, idx) => {
          const active = idx === activeIndex;
          const label = t.chapters[chapter.labelKey];
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToElement(chapter.id)}
              aria-current={active ? 'location' : undefined}
              aria-label={label}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`rounded-sm px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] transition-all duration-300 ${
                  active
                    ? 'opacity-100 translate-x-0 bg-[#0B0B0D]/85 border border-[rgba(245,242,235,0.16)] text-[#F5F2EB]'
                    : 'opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 bg-[#0B0B0D]/80 text-[#A9A49A]'
                }`}
              >
                {label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-2.5 w-2.5 bg-[#FF6A1A] ring-4 ring-[#FF6A1A]/20'
                    : idx < activeIndex
                      ? 'h-1.5 w-1.5 bg-[#FF6A1A]/65 group-hover:bg-[#FF6A1A]'
                      : 'h-1.5 w-1.5 border border-[rgba(245,242,235,0.4)] bg-transparent group-hover:border-[#F5F2EB]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
