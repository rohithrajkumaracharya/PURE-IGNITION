import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { MoveHorizontal, MessageCircle, ArrowRight } from 'lucide-react';
import type { Language } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import {
  PPF_FINISHES,
  clampGatePercent,
  getPpfFinishById,
  pointerClientXToPercent,
  type PpfFinishId,
} from '../utils/ppfComparison';
import { buildWhatsAppUrl } from '../utils/studioLogic';
import { trackEvent } from '../utils/analytics';
import { Reveal } from './Reveal';

interface PpfComparisonSectionProps {
  t: TranslationBundle;
  lang: Language;
  onEnquirePpf: () => void;
}

export function PpfComparisonSection({
  t,
  lang,
  onEnquirePpf,
}: PpfComparisonSectionProps) {
  const [selectedId, setSelectedId] = useState<PpfFinishId>('gloss');
  const [gatePercent, setGatePercent] = useState(50);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const afterClipRef = useRef<HTMLDivElement>(null);
  const gateLineRef = useRef<HTMLDivElement>(null);
  const sliderInputRef = useRef<HTMLInputElement>(null);
  const hasInteractedRef = useRef(false);
  const hasPeekedRef = useRef(false);
  const activePercentRef = useRef(50);

  const finish = getPpfFinishById(selectedId);
  const copy = t.ppfComparison.finishes[selectedId];
  const durability = lang === 'kn' ? finish.durabilityKn : finish.durabilityEn;
  const whatsappUrl = buildWhatsAppUrl({
    serviceName: `${t.services.ppf.title} — ${copy.title}`,
    lang,
  });

  // Update visual gate directly via DOM refs for silky 60fps dragging
  const applyGateVisual = (pct: number) => {
    const clamped = clampGatePercent(pct);
    activePercentRef.current = clamped;
    if (afterClipRef.current) {
      afterClipRef.current.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    }
    if (gateLineRef.current) {
      gateLineRef.current.style.left = `${clamped}%`;
    }
    if (sliderInputRef.current) {
      sliderInputRef.current.value = String(Math.round(clamped));
    }
  };

  // Gentle one-time auto-peek sweep when scrolled into view so visitors immediately feel the gate
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPeekedRef.current && !hasInteractedRef.current) {
            hasPeekedRef.current = true;
            const start = performance.now();
            const duration = 1700;

            const step = (now: number) => {
              if (hasInteractedRef.current) return;
              const tNorm = Math.min(1, (now - start) / duration);
              // Gentle ease curve: 50 -> 28 -> 66 -> 50
              let pct = 50;
              if (tNorm < 0.32) {
                const k = tNorm / 0.32;
                pct = 50 - Math.sin(k * (Math.PI / 2)) * 22;
              } else if (tNorm < 0.72) {
                const k = (tNorm - 0.32) / 0.4;
                pct = 28 + (1 - Math.cos(k * Math.PI)) * 19;
              } else {
                const k = (tNorm - 0.72) / 0.28;
                pct = 66 - (1 - Math.cos(k * Math.PI)) * 8;
              }
              applyGateVisual(pct);
              if (tNorm < 1) {
                rafId = requestAnimationFrame(step);
              } else {
                applyGateVisual(50);
                setGatePercent(50);
              }
            };
            rafId = requestAnimationFrame(step);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const pct = pointerClientXToPercent(clientX, rect.left, rect.width);
    applyGateVisual(pct);
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    hasInteractedRef.current = true;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    setGatePercent(activePercentRef.current);
  };

  const handleTabSelect = (id: PpfFinishId) => {
    hasInteractedRef.current = true;
    setSelectedId(id);
    // Reset smoothly to center when switching PPF type
    applyGateVisual(50);
    setGatePercent(50);
  };

  return (
    <section
      id="compare"
      ref={sectionRef}
      className="bg-[#0B0B0D] border-t border-[rgba(245,242,235,0.08)] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10">
          <Reveal variant="up" className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF6A1A]">{t.ppfComparison.kicker}</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
              {t.ppfComparison.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A9A49A]">
              {t.ppfComparison.subheading}
            </p>
          </Reveal>

          {/* Interactive PPF type segmented tabs */}
          <Reveal variant="right" delayMs={120} className="shrink-0">
            <div
              role="tablist"
              aria-label={t.ppfComparison.kicker}
              className="grid grid-cols-2 sm:inline-flex sm:flex-nowrap gap-1.5 rounded-sm border border-[rgba(245,242,235,0.14)] bg-[#141417] p-1"
            >
              {PPF_FINISHES.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleTabSelect(item.id)}
                    className={`rounded-sm px-3 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap min-h-[44px] ${
                      active
                        ? 'bg-[#FF6A1A] text-[#0B0B0D] font-semibold'
                        : 'text-[#A9A49A] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {t.ppfComparison.finishes[item.id].tab}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal variant="rule" className="ignition-rule mb-8" />

        {/* Single-frame sliding gate stage */}
        <Reveal variant="scale" delayMs={80}>
          <div
            ref={stageRef}
            data-testid="ppf-gate-stage"
            data-finish={selectedId}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-sm border border-[rgba(245,242,235,0.14)] bg-[#141417] select-none touch-none ${
              dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
            }`}
          >
            {/* LEFT / BASE LAYER: Before PPF */}
            <div className="absolute inset-0">
              <img
                src={finish.image}
                alt={`${copy.title} — ${t.ppfComparison.beforeLabel}`}
                draggable={false}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-[filter] duration-300"
                style={{ filter: finish.beforeFilter }}
              />

              {/* Subtle fine micro-swirl texture overlay on unprotected paint */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
                style={{ opacity: finish.swirlOpacity }}
              >
                <defs>
                  <pattern
                    id="swirl-haze"
                    width="96"
                    height="96"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle
                      cx="32"
                      cy="38"
                      r="20"
                      fill="none"
                      stroke="rgba(245,242,235,0.22)"
                      strokeWidth="0.6"
                      strokeDasharray="12 18"
                    />
                    <circle
                      cx="72"
                      cy="62"
                      r="24"
                      fill="none"
                      stroke="rgba(245,242,235,0.18)"
                      strokeWidth="0.5"
                      strokeDasharray="14 22"
                    />
                    <line
                      x1="12"
                      y1="74"
                      x2="48"
                      y2="52"
                      stroke="rgba(245,242,235,0.14)"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#swirl-haze)" />
              </svg>

              {/* Soft vignette for edge labels */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/75 via-transparent to-[#0B0B0D]/45"
              />
            </div>

            {/* RIGHT / REVEALED LAYER: After PPF (clipped seamlessly at the gate) */}
            <div
              ref={afterClipRef}
              className="absolute inset-0 will-change-[clip-path]"
              style={{ clipPath: `inset(0 0 0 ${gatePercent}%)` }}
            >
              <img
                src={finish.image}
                alt={`${copy.title} — ${t.ppfComparison.afterPrefix} PPF`}
                draggable={false}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-[filter] duration-300"
                style={{ filter: finish.afterFilter }}
              />

              {/* Satin-matte diffusion finish layer for Matte PPF preview */}
              {finish.matteSheenOpacity > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(225,220,212,0.42)_0%,rgba(160,156,148,0.16)_45%,rgba(15,15,18,0.28)_100%)] mix-blend-soft-light"
                  style={{ opacity: finish.matteSheenOpacity * 2 }}
                />
              )}

              {/* Subtle selected-panel protection contour highlight */}
              {finish.showPanelZones && (
                <svg
                  viewBox="0 0 1200 675"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M250 560 C340 430, 560 220, 810 185 L975 300 C880 430, 720 555, 510 615 Z"
                    fill="rgba(255,106,26,0.10)"
                    stroke="#FF6A1A"
                    strokeWidth="2"
                    strokeDasharray="10 6"
                  />
                  <path
                    d="M845 340 C930 330, 1020 380, 1070 465 L920 545 C830 510, 800 420, 845 340 Z"
                    fill="rgba(255,106,26,0.08)"
                    stroke="#FF6A1A"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                </svg>
              )}

              {/* Subtle wet optical edge tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/70 via-transparent to-[#0B0B0D]/40"
              />
            </div>

            {/* Corner before/after labels */}
            <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 rounded-sm bg-[#0B0B0D]/82 backdrop-blur-sm border border-[rgba(245,242,235,0.16)] px-2.5 sm:px-3 py-1.5">
              <p className="text-[11px] sm:text-xs font-semibold text-[#F5F2EB]">{t.ppfComparison.beforeLabel}</p>
              <p className="hidden sm:block text-[11px] text-[#A9A49A]">{copy.beforeNote}</p>
            </div>

            <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-10 rounded-sm bg-[#0B0B0D]/82 backdrop-blur-sm border border-[#FF6A1A]/55 px-2.5 sm:px-3 py-1.5 text-right">
              <p className="text-[11px] sm:text-xs font-semibold text-[#FF6A1A]">
                {t.ppfComparison.afterPrefix} · {copy.tab}
              </p>
              <p className="hidden sm:block text-[11px] text-[#D6D1C7]">{copy.afterNote}</p>
            </div>

            {/* The Sliding Gate Vertical Beam + Tactile Handle */}
            <div
              ref={gateLineRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2 will-change-[left]"
              style={{ left: `${gatePercent}%` }}
            >
              <div className="h-full w-[2px] bg-[#FF6A1A] shadow-[0_0_18px_rgba(255,106,26,0.75)]" />
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-[#FF6A1A] bg-[#0B0B0D]/92 text-[#F5F2EB] shadow-xl">
                <MoveHorizontal className="h-5 w-5 text-[#FF6A1A]" />
              </div>
            </div>

            {/* Accessible keyboard slider synchronized with the visual gate */}
            <input
              ref={sliderInputRef}
              type="range"
              min={0}
              max={100}
              defaultValue={gatePercent}
              aria-label={t.ppfComparison.sliderAria}
              onChange={(e) => {
                hasInteractedRef.current = true;
                const val = Number(e.target.value);
                applyGateVisual(val);
                setGatePercent(val);
              }}
              className="sr-only focus:not-sr-only focus:fixed focus:bottom-6 focus:left-6 focus:z-50 focus:bg-[#0B0B0D] focus:p-2"
            />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#78746C]">
            <span className="inline-flex items-center gap-1.5 text-[#A9A49A]">
              <MoveHorizontal className="h-3.5 w-3.5 text-[#FF6A1A]" aria-hidden="true" />
              <span>{t.ppfComparison.dragHint}</span>
            </span>
            <span>{t.ppfComparison.illustrationNote}</span>
          </div>
        </Reveal>

        {/* Details & direct actions beneath the gate */}
        <Reveal
          variant="up"
          delayMs={120}
          className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-t border-[rgba(245,242,235,0.1)] pt-7"
        >
          <div className="max-w-2xl">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F2EB]">
              {copy.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#D6D1C7]">
              {copy.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A9A49A]">
              <span className="text-[#F5F2EB] font-medium tabular-nums">
                {t.ppfComparison.durabilityLabel}: {durability}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.ppfComparison.studioOnlyLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{t.ppfComparison.pricingLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onEnquirePpf}
              className="inline-flex items-center gap-2 rounded-sm bg-[#FF6A1A] px-5 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[#FF7E38] transition-colors min-h-[48px] whitespace-nowrap"
            >
              <span>{t.ppfComparison.enquireBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', {
                  source: 'ppf_comparison',
                  finish: selectedId,
                })
              }
              className="inline-flex items-center gap-2 rounded-sm border border-[rgba(245,242,235,0.24)] px-5 py-3 text-sm font-medium text-[#F5F2EB] hover:border-[#F5F2EB] transition-colors min-h-[48px] whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.ppfComparison.whatsappBtn}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
