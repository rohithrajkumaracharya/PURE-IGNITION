import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE_PATH, type Language } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/studioLogic';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';
import { HeroFlowCanvas } from './HeroFlowCanvas';

interface HeroSectionProps {
  t: TranslationBundle;
  lang: Language;
  onToggleLanguage: (next: Language) => void;
  onBookClick: () => void;
}

export function HeroSection({
  t,
  lang,
  onToggleLanguage,
  onBookClick,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const heroWhatsAppUrl = buildWhatsAppUrl({ lang });

  // Silky 60fps scroll-linked parallax on hero backdrop and text lift
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const height = Math.max(1, section.offsetHeight);
      const y = window.scrollY;
      const ratio = Math.max(0, Math.min(1, y / height));

      if (bgImgRef.current) {
        const shiftY = ratio * 92;
        const scale = 1 + ratio * 0.08;
        bgImgRef.current.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale})`;
      }

      if (contentRef.current) {
        const liftY = ratio * -34;
        const opacity = Math.max(0, 1 - ratio * 1.15);
        contentRef.current.style.transform = `translate3d(0, ${liftY}px, 0)`;
        contentRef.current.style.opacity = String(opacity);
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
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-4rem)] pt-16 flex-col justify-between bg-[#0B0B0D]"
    >
      {/* Full-bleed studio backdrop with smooth scroll parallax */}
      <div className="relative flex flex-1 items-end overflow-hidden min-h-[560px] lg:min-h-[640px]">
        {!imgFailed ? (
          <img
            ref={bgImgRef}
            src={HERO_IMAGE_PATH}
            alt="Pure Ignition detailing studio bay in Mysuru with hexagonal LED ceiling lights and dark polished floor"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#1C1C21_0%,#0B0B0D_75%)]"
          />
        )}

        {/* Slow studio inspection light sweep gliding across polished car paint */}
        {!imgFailed && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="pi-hero-light-sweep" />
          </div>
        )}

        {/* Measured contrast scrim for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/65 to-[#0B0B0D]/65 sm:via-[#0B0B0D]/55 sm:to-[#0B0B0D]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/90 via-[#0B0B0D]/45 to-transparent"
        />

        {/* Interactive architectural airflow ribbons reacting to cursor & scroll */}
        <HeroFlowCanvas sectionRef={sectionRef} />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pb-10 pt-14 sm:pb-16 sm:pt-20 will-change-transform"
        >
          {/* Language switch placed cleanly in the hero toolbar rather than cluttering the header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#D6D1C7]">
              {t.hero.kicker}
            </p>

            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex rounded-sm border border-[rgba(245,242,235,0.2)] bg-[#0B0B0D]/70 backdrop-blur-sm p-1"
            >
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => onToggleLanguage('en')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap min-h-[32px] ${
                  lang === 'en'
                    ? 'bg-[#F5F2EB] text-[#0B0B0D]'
                    : 'text-[#D6D1C7] hover:text-[#F5F2EB]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                aria-pressed={lang === 'kn'}
                onClick={() => onToggleLanguage('kn')}
                className={`px-3 py-1 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap min-h-[32px] ${
                  lang === 'kn'
                    ? 'bg-[#F5F2EB] text-[#0B0B0D]'
                    : 'text-[#D6D1C7] hover:text-[#F5F2EB]'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>
          </div>

          <Reveal variant="up" delayMs={40}>
            <h1 className="max-w-3xl font-display font-bold tracking-tight text-[#F5F2EB] leading-[1.04] text-[clamp(2.35rem,5vw,4.25rem)]">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block text-[#F5F2EB]/90">{t.hero.headlineLine2}</span>
            </h1>
          </Reveal>

          <Reveal variant="up" delayMs={120}>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D6D1C7]">
              {t.hero.subline}
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#FF6A1A] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors whitespace-nowrap min-h-[48px]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'hero' })}
              className="inline-flex items-center gap-2 rounded-sm border border-[rgba(245,242,235,0.28)] bg-[#0B0B0D]/60 px-6 py-3 text-sm sm:text-base font-medium text-[#F5F2EB] hover:border-[#F5F2EB] transition-colors whitespace-nowrap min-h-[48px]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-width hairline durability & business facts strip with staggered reveal */}
      <div className="border-t border-b border-[rgba(245,242,235,0.1)] bg-[#0B0B0D]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-[rgba(245,242,235,0.08)]">
          {t.hero.facts.map((fact, idx) => (
            <Reveal
              key={fact.label}
              variant="up"
              delayMs={idx * 70}
              className="px-4 py-5 sm:px-6"
            >
              <p className="text-xs font-medium text-[#A9A49A]">{fact.label}</p>
              <p className="mt-1.5 font-display text-base sm:text-lg font-semibold text-[#F5F2EB] tabular-nums">
                {fact.value}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
