import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  STUDIO_CONFIG,
  type Language,
  type ServiceConfig,
  type ServiceId,
} from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import {
  computeHorizontalTrackOffset,
  computeStickyProgress,
} from '../utils/scrollChoreography';
import { useSmoothScroll } from './SmoothScroll';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  t: TranslationBundle;
  lang: Language;
  activeServiceId: ServiceId | null;
  onSelectService: (id: ServiceId) => void;
}

function ServiceCardGraphic({ id }: { id: ServiceId }) {
  if (id === 'denting-painting') {
    return (
      <svg
        viewBox="0 0 240 120"
        className="h-24 w-full text-[#F5F2EB]/20"
        fill="none"
        aria-hidden="true"
      >
        <path d="M18 82C65 44 135 44 222 82" stroke="currentColor" strokeWidth="1.25" />
        <path
          d="M18 96C65 58 135 58 222 96"
          stroke="#FF6A1A"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        <circle cx="120" cy="54" r="2.5" fill="#FF6A1A" />
      </svg>
    );
  }
  if (id === 'car-wash') {
    return (
      <svg
        viewBox="0 0 240 120"
        className="h-24 w-full text-[#F5F2EB]/20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M36 74C56 54 84 54 104 74C124 94 152 94 172 74C188 58 202 58 214 70"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M36 48C56 28 84 28 104 48C124 68 152 68 172 48"
          stroke="#FF6A1A"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 240 120"
      className="h-24 w-full text-[#F5F2EB]/20"
      fill="none"
      aria-hidden="true"
    >
      <rect x="40" y="28" width="160" height="64" rx="4" stroke="currentColor" strokeWidth="1.25" />
      <line x1="40" y1="60" x2="200" y2="60" stroke="currentColor" strokeWidth="0.75" />
      <line
        x1="120"
        y1="28"
        x2="120"
        y2="92"
        stroke="#FF6A1A"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

function ServiceCard({
  service,
  t,
  lang,
  isActive,
  onSelect,
}: {
  service: ServiceConfig;
  t: TranslationBundle;
  lang: Language;
  isActive: boolean;
  onSelect: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const content = t.services[service.id];
  const hasPhoto = Boolean(service.image && !imgFailed);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`pi-service-card sheen-hover group flex flex-col justify-between text-left shrink-0 snap-start w-[300px] sm:w-[350px] lg:w-[380px] min-h-[430px] sm:min-h-[465px] rounded-sm border bg-[#141417] ${
        isActive
          ? 'border-[#FF6A1A]'
          : 'border-[rgba(245,242,235,0.12)] hover:border-[rgba(245,242,235,0.38)]'
      }`}
    >
      {hasPhoto ? (
        <>
          <img
            src={service.image}
            alt={`${content.title} at Pure Ignition Mysuru`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="pi-service-card-img absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/80 via-transparent to-transparent h-28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/72 to-[#0B0B0D]/15"
          />
        </>
      ) : (
        <div className="relative z-10 flex items-center justify-between px-6 pt-8">
          <ServiceCardGraphic id={service.id} />
        </div>
      )}

      <div
        className={`relative z-10 flex flex-col justify-between p-6 ${
          hasPhoto ? 'h-full flex-1' : 'pt-4 flex-1'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-mono tabular-nums text-[#D6D1C7]">
            {service.index}
            <span className="mx-2 text-[#F5F2EB]/35" aria-hidden="true">
              ·
            </span>
            <span className="font-sans">
              {service.doorstepEligible
                ? t.servicesSection.doorstepAvailable
                : t.servicesSection.studioOnly}
            </span>
          </p>
          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-[#D6D1C7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A1A]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-auto pt-8">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F2EB]">
            {content.title}
          </h3>
          <p className="mt-2 text-sm text-[#D6D1C7] leading-relaxed">
            {content.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A9A49A] border-t border-[rgba(245,242,235,0.12)] pt-4">
            {service.durabilityRange && (
              <>
                <span className="text-[#F5F2EB] font-medium tabular-nums">
                  {t.servicesSection.durabilityPrefix}: {service.durabilityRange[lang]}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{t.servicesSection.priceLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#FF6A1A] font-medium">{t.servicesSection.viewDetails}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * Sticky scroll-driven horizontal showcase on desktop (lg+) matching luxury studio
 * scrollytelling. Falls back smoothly to a horizontal touch-snap carousel on mobile/tablet
 * and respects prefers-reduced-motion.
 */
export function ServicesSection({
  t,
  lang,
  activeServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const { scrollToY } = useSmoothScroll();
  const totalServices = STUDIO_CONFIG.services.length;

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 1024 && !prefersReduced;
      if (!isDesktop) {
        track.style.transform = '';
        return;
      }

      const rect = section.getBoundingClientRect();
      const progress = computeStickyProgress({
        sectionTop: rect.top,
        sectionHeight: section.offsetHeight,
        viewportHeight: window.innerHeight,
        stickyOffset: 64,
      });

      const offset = computeHorizontalTrackOffset(
        progress,
        track.scrollWidth,
        viewport.clientWidth
      );
      track.style.transform = `translate3d(${offset}px, 0, 0)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress)})`;
      }

      const nextIndex = Math.min(
        totalServices - 1,
        Math.round(progress * (totalServices - 1))
      );
      setActiveCardIndex((prev) => (prev === nextIndex ? prev : nextIndex));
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
  }, [totalServices]);

  const jumpStep = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(totalServices - 1, activeCardIndex + delta));
    const viewport = viewportRef.current;
    const section = sectionRef.current;

    if (window.innerWidth < 1024 && viewport) {
      viewport.scrollBy({ left: delta * 340, behavior: 'smooth' });
      setActiveCardIndex(nextIdx);
      return;
    }

    if (!section) return;
    const absTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollable = Math.max(1, section.offsetHeight - (window.innerHeight - 64));
    const ratio = nextIdx / Math.max(1, totalServices - 1);
    const targetY = absTop - 64 + ratio * scrollable;
    scrollToY(targetY);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#0B0B0D] lg:min-h-[215vh]"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100svh-4rem)] flex flex-col justify-center py-20 lg:py-10 overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 mb-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <Reveal variant="up" className="max-w-2xl">
              <p className="text-sm font-medium text-[#FF6A1A]">
                {t.servicesSection.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
                {t.servicesSection.heading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A9A49A] leading-relaxed max-w-xl">
                {t.servicesSection.subheading}
              </p>
            </Reveal>

            <Reveal variant="right" delayMs={90} className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs tabular-nums text-[#F5F2EB]">
                  {String(activeCardIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalServices).padStart(2, '0')}
                </span>
                <div className="hidden sm:block h-[2px] w-24 bg-[rgba(245,242,235,0.14)] overflow-hidden">
                  <div
                    ref={progressBarRef}
                    style={{ transform: 'scaleX(0.14)' }}
                    className="h-full w-full origin-left bg-[#FF6A1A] will-change-transform"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpStep(-1)}
                  aria-label="Previous service"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(245,242,235,0.2)] text-[#F5F2EB] hover:border-[#FF6A1A] hover:text-[#FF6A1A] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpStep(1)}
                  aria-label="Next service"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(245,242,235,0.2)] text-[#F5F2EB] hover:border-[#FF6A1A] hover:text-[#FF6A1A] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
          <Reveal variant="rule" delayMs={80} className="ignition-rule mt-6" />
        </div>

        {/* Horizontal glide track (scroll-scrubbed on lg+, touch snap on mobile/tablet) */}
        <div
          ref={viewportRef}
          onScroll={(e) => {
            if (window.innerWidth >= 1024) return;
            const el = e.currentTarget;
            const approxIdx = Math.min(
              totalServices - 1,
              Math.max(0, Math.round(el.scrollLeft / 332))
            );
            setActiveCardIndex(approxIdx);
          }}
          className="mx-auto w-full max-w-6xl px-4 sm:px-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar"
        >
          <div
            ref={trackRef}
            className="flex gap-5 w-max py-2 pr-6 will-change-transform"
          >
            {STUDIO_CONFIG.services.map((service, idx) => (
              <Reveal
                key={service.id}
                variant="up"
                delayMs={idx * 65}
                className="shrink-0 snap-start"
              >
                <ServiceCard
                  service={service}
                  t={t}
                  lang={lang}
                  isActive={activeServiceId === service.id}
                  onSelect={() => onSelectService(service.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
