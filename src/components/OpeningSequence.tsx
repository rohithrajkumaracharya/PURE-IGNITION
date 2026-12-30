import { useEffect, useRef, useState } from 'react';
import { HERO_IMAGE_PATH, STUDIO_CONFIG, type Language } from '../config/studio';
import {
  INTRO_DURATION_MS,
  calculateCarTransform,
  calculateSweepPercent,
  clamp01,
  easeOutCubic,
  getIntroPhase,
  type IntroPhase,
} from '../utils/introSequence';

interface OpeningSequenceProps {
  lang: Language;
  onComplete: () => void;
}

const INTRO_COPY = {
  en: {
    skip: 'Skip intro',
    arrival: 'Entering studio bay',
    sweep: 'Applying paint protection film',
    reveal: 'Protected. Ready for Mysuru.',
    subline: 'PPF & Car Detailing Studio · Mysuru',
  },
  kn: {
    skip: 'ಪರಿಚಯ ಬಿಡಿ',
    arrival: 'ಸ್ಟುಡಿಯೋ ಪ್ರವೇಶಿಸುತ್ತಿದೆ',
    sweep: 'ಪೇಂಟ್ ಪ್ರೊಟೆಕ್ಷನ್ ಫಿಲ್ಮ್ ಅಳವಡಿಕೆ',
    reveal: 'ರಕ್ಷಿತವಾಗಿದೆ. ಮೈಸೂರಿಗೆ ಸಿದ್ಧ.',
    subline: 'PPF ಮತ್ತು ಕಾರ್ ಡಿಟೇಲಿಂಗ್ ಸ್ಟುಡಿಯೋ · ಮೈಸೂರು',
  },
} as const;

export function OpeningSequence({ lang, onComplete }: OpeningSequenceProps) {
  const copy = INTRO_COPY[lang];
  const [phase, setPhase] = useState<IntroPhase>('arrival');

  const rootRef = useRef<HTMLDivElement>(null);
  const rawCarRef = useRef<HTMLDivElement>(null);
  const ppfLayerRef = useRef<HTMLDivElement>(null);
  const ppfCarRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const hexFrameRef = useRef<SVGSVGElement>(null);
  const brandWrapRef = useRef<HTMLDivElement>(null);
  const brandTitleRef = useRef<HTMLDivElement>(null);
  const brandRuleRef = useRef<HTMLDivElement>(null);
  const brandSubRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finish();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const startTime = performance.now();
    let rafId = 0;
    let lastPhase: IntroPhase = 'arrival';

    const tick = (now: number) => {
      if (completedRef.current) return;
      const elapsed = now - startTime;
      const progress = clamp01(elapsed / INTRO_DURATION_MS);
      const nextPhase = getIntroPhase(progress);

      if (nextPhase !== lastPhase) {
        lastPhase = nextPhase;
        setPhase(nextPhase);
      }

      // 1. Progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      // 2. Hexagonal ceiling light frame fade/draw-in
      if (hexFrameRef.current) {
        const hexT = easeOutCubic(clamp01(progress / 0.25));
        hexFrameRef.current.style.opacity = String(0.18 + hexT * 0.42);
        hexFrameRef.current.style.transform = `scale(${1.06 - hexT * 0.06})`;
      }

      // 3. Arriving car transforms (raw + PPF-protected layers move in lockstep!)
      const car = calculateCarTransform(progress);
      const transformStr = `translate3d(${car.translateXPercent}%, 0, 0) scale(${car.scale})`;
      if (rawCarRef.current) {
        rawCarRef.current.style.transform = transformStr;
        rawCarRef.current.style.opacity = String(car.opacity);
      }
      if (ppfCarRef.current) {
        ppfCarRef.current.style.transform = transformStr;
        ppfCarRef.current.style.opacity = String(car.opacity);
      }

      // 4. PPF optical sweep transition (left-to-right clip reveal + laser beam)
      const sweepPct = calculateSweepPercent(progress);
      if (ppfLayerRef.current) {
        ppfLayerRef.current.style.clipPath = `inset(0 ${100 - sweepPct}% 0 0)`;
      }
      if (beamRef.current) {
        const beamVisible = progress >= 0.19 && progress <= 0.62;
        const edgeFade =
          progress < 0.23
            ? clamp01((progress - 0.19) / 0.04)
            : progress > 0.58
            ? clamp01((0.62 - progress) / 0.04)
            : 1;
        beamRef.current.style.left = `${sweepPct}%`;
        beamRef.current.style.opacity = beamVisible ? String(edgeFade) : '0';
      }

      // Subtle optical gloss sheen sweep across hood after PPF locks
      if (sheenRef.current) {
        const sheenT = clamp01((progress - 0.52) / 0.22);
        const sheenOpacity = progress > 0.52 && progress < 0.74 ? Math.sin(sheenT * Math.PI) * 0.42 : 0;
        sheenRef.current.style.transform = `translate3d(${-40 + sheenT * 180}%, 0, 0) skewX(-22deg)`;
        sheenRef.current.style.opacity = String(sheenOpacity);
      }

      // 5. Company name reveal ("Pure Ignition")
      const brandT = easeOutCubic(clamp01((progress - 0.56) / 0.18));
      const subT = easeOutCubic(clamp01((progress - 0.66) / 0.16));
      if (brandWrapRef.current) {
        brandWrapRef.current.style.opacity = String(brandT > 0 ? 1 : 0);
      }
      if (brandTitleRef.current) {
        brandTitleRef.current.style.transform = `translate3d(0, ${(1 - brandT) * 105}%, 0)`;
        brandTitleRef.current.style.opacity = String(brandT);
      }
      if (brandRuleRef.current) {
        brandRuleRef.current.style.transform = `scaleX(${brandT})`;
        brandRuleRef.current.style.opacity = String(brandT);
      }
      if (brandSubRef.current) {
        brandSubRef.current.style.transform = `translate3d(0, ${(1 - subT) * 14}px, 0)`;
        brandSubRef.current.style.opacity = String(subT);
      }

      // 6. Seamless exit lift/fade into live Hero
      if (rootRef.current) {
        if (progress > 0.84) {
          const exitT = easeOutCubic((progress - 0.84) / 0.16);
          rootRef.current.style.opacity = String(1 - exitT);
          rootRef.current.style.transform = `scale(${1 + exitT * 0.025})`;
        } else {
          rootRef.current.style.opacity = '1';
          rootRef.current.style.transform = 'scale(1)';
        }
      }

      if (progress >= 1) {
        finish();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const statusText =
    phase === 'arrival'
      ? copy.arrival
      : phase === 'ppf-sweep'
      ? copy.sweep
      : copy.reveal;

  return (
    <div
      ref={rootRef}
      data-testid="opening-sequence"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Pure Ignition opening sequence"
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-[#0B0B0D] text-[#F5F2EB] will-change-transform"
    >
      {/* Subtle animated hexagonal light-strip geometry */}
      <svg
        ref={hexFrameRef}
        viewBox="0 0 1200 680"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20 will-change-transform"
      >
        <g stroke="#F5F2EB" strokeOpacity="0.16" strokeWidth="1" fill="none">
          <polygon points="360,30 460,30 510,115 460,200 360,200 310,115" />
          <polygon points="510,30 610,30 660,115 610,200 510,200 460,115" />
          <polygon points="660,30 760,30 810,115 760,200 660,200 610,115" />
          <polygon points="760,115 860,115 910,200 860,285 760,285 710,200" />
        </g>
        <line
          x1="80"
          y1="575"
          x2="1120"
          y2="575"
          stroke="#FF6A1A"
          strokeOpacity="0.38"
          strokeWidth="1.5"
        />
      </svg>

      {/* Base layer: raw un-coated matte/muted car arriving */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={rawCarRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: 'translate3d(18%, 0, 0) scale(1.12)', opacity: 0 }}
        >
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[0.58] saturate-[0.35] contrast-[0.92]"
          />
          <div className="absolute inset-0 bg-[#0B0B0D]/35" />
        </div>
      </div>

      {/* Clipped top layer: optical high-gloss PPF revealed behind the orange sweep */}
      <div
        ref={ppfLayerRef}
        className="absolute inset-0 overflow-hidden will-change-[clip-path]"
        style={{ clipPath: 'inset(0 100% 0 0)' }}
      >
        <div
          ref={ppfCarRef}
          className="absolute inset-0 will-change-transform"
          style={{ transform: 'translate3d(18%, 0, 0) scale(1.12)', opacity: 0 }}
        >
          <img
            src={HERO_IMAGE_PATH}
            alt="Sleek dark coupe inside Pure Ignition studio with glossy paint protection film applied"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[1.06] saturate-[1.18] contrast-[1.12]"
          />
        </div>
        {/* Thin glossy optical edge tint hinting at wet-look film finish */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0B0B0D]/45 via-transparent to-[#FF6A1A]/10"
        />
      </div>

      {/* Sweeping diagonal optical gloss reflection after film finishes */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[34%] bg-gradient-to-r from-transparent via-[#F5F2EB]/30 to-transparent opacity-0 will-change-transform"
      />

      {/* PPF application beam line */}
      <div
        ref={beamRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 opacity-0 will-change-[left,opacity]"
        style={{ left: '0%' }}
      >
        <div className="h-full w-full bg-[#FF6A1A]" />
        <div className="absolute inset-y-0 -left-5 w-10 bg-gradient-to-r from-transparent via-[#FF6A1A]/45 to-transparent" />
        <div className="absolute inset-y-0 -left-1 w-[4px] bg-gradient-to-r from-transparent via-[#F5F2EB]/85 to-transparent" />
      </div>

      {/* Contrast vignette for crisp typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/92 via-[#0B0B0D]/28 to-[#0B0B0D]/68"
      />

      {/* Top minimal chrome: Skip Intro */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <span className="font-mono text-xs tabular-nums tracking-[0.18em] text-[#D6D1C7]">
          MYSURU · 570016
        </span>

        <button
          type="button"
          onClick={finish}
          className="rounded-sm border border-[rgba(245,242,235,0.28)] bg-[#0B0B0D]/70 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-[#F5F2EB] hover:border-[#FF6A1A] hover:text-[#FF6A1A] transition-colors min-h-[40px] whitespace-nowrap"
        >
          {copy.skip}
        </button>
      </div>

      {/* Center Company Name Transition ("Pure Ignition") */}
      <div
        ref={brandWrapRef}
        className="relative z-20 flex flex-1 flex-col items-center justify-center px-6 text-center opacity-0 pointer-events-none"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,11,13,0.52)_0%,rgba(11,11,13,0.22)_34%,transparent_62%)]"
        />

        <div className="relative z-10 overflow-hidden py-1">
          <div
            ref={brandTitleRef}
            className="font-display text-[clamp(2.6rem,7.5vw,5.75rem)] font-bold tracking-[0.06em] uppercase leading-none text-[#F5F2EB] will-change-transform drop-shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
            style={{ transform: 'translate3d(0, 105%, 0)', opacity: 0 }}
          >
            {STUDIO_CONFIG.brandName}
          </div>
        </div>

        <div
          ref={brandRuleRef}
          aria-hidden="true"
          className="relative z-10 mt-4 h-[2px] w-44 sm:w-64 origin-center bg-gradient-to-r from-transparent via-[#FF6A1A] to-transparent will-change-transform"
          style={{ transform: 'scaleX(0)', opacity: 0 }}
        />

        <p
          ref={brandSubRef}
          className="relative z-10 mt-4 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#E8E3D9] will-change-transform drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          style={{ transform: 'translate3d(0, 14px, 0)', opacity: 0 }}
        >
          {copy.subline}
        </p>
      </div>

      {/* Bottom slim status caption + real progress rail */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="mb-3 flex items-center justify-between gap-4 text-xs text-[#D6D1C7]">
          <span>{statusText}</span>
          <span className="font-mono tabular-nums text-[#FF6A1A]">
            {phase === 'arrival'
              ? '01 / 03'
              : phase === 'ppf-sweep'
              ? '02 / 03'
              : '03 / 03'}
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden bg-[rgba(245,242,235,0.14)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#FF6A1A] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  );
}
