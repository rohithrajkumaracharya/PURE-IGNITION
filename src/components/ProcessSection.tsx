import { useEffect, useRef } from 'react';
import type { TranslationBundle } from '../data/translations';
import { clamp01 } from '../utils/scrollChoreography';
import { Reveal } from './Reveal';

interface ProcessSectionProps {
  t: TranslationBundle;
}

export function ProcessSection({ t }: ProcessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.15;
      const p = clamp01((start - rect.top) / (start - end + rect.height * 0.35));
      if (beamRef.current) {
        beamRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#111114] border-y border-[rgba(245,242,235,0.08)] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal variant="up" className="max-w-2xl">
          <p className="text-sm font-medium text-[#FF6A1A]">{t.processSection.kicker}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
            {t.processSection.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A9A49A] leading-relaxed">
            {t.processSection.subheading}
          </p>
        </Reveal>

        {/* Scroll-scrubbed ignition beam growing across all 7 stages */}
        <div className="relative mt-10 h-[2px] w-full bg-[rgba(245,242,235,0.1)] overflow-hidden">
          <div
            ref={beamRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#FF6A1A] via-[#FF8C42] to-[#F5F2EB] will-change-transform"
          />
        </div>

        <ol className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7">
          {t.processSection.stages.map((stage, idx) => (
            <Reveal
              key={stage.index}
              as="li"
              variant="up"
              delayMs={idx * 65}
              className={`py-6 sm:pr-5 border-b border-[rgba(245,242,235,0.08)] lg:border-b-0 ${
                idx > 0 ? 'lg:border-l lg:border-[rgba(245,242,235,0.08)] lg:pl-5' : ''
              }`}
            >
              <span className="font-mono text-xs tabular-nums text-[#FF6A1A]">
                {stage.index}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-[#F5F2EB]">
                {stage.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#A9A49A]">
                {stage.description}
              </p>
            </Reveal>
          ))}
        </ol>

        {/* Studio vs Doorstep boundary note */}
        <Reveal
          variant="scale"
          delayMs={140}
          className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border border-[rgba(245,242,235,0.1)] bg-[#0B0B0D] rounded-sm p-6"
        >
          <h3 className="font-display text-base font-semibold text-[#F5F2EB] shrink-0 sm:w-64">
            {t.processSection.doorstepNoteTitle}
          </h3>
          <p className="text-sm leading-relaxed text-[#D6D1C7] max-w-3xl">
            {t.processSection.doorstepNoteBody}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
