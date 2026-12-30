export type IntroPhase = 'arrival' | 'ppf-sweep' | 'brand-reveal' | 'exit' | 'done';

export const INTRO_DURATION_MS = 4200;

export interface IntroSkipOptions {
  search: string;
  prefersReducedMotion: boolean;
}

export function shouldSkipIntro(options: IntroSkipOptions): boolean {
  if (options.prefersReducedMotion) return true;
  const params = new URLSearchParams(options.search);
  if (params.get('autostart') === '1') return true;
  return false;
}

export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function getIntroPhase(progress: number): IntroPhase {
  const p = clamp01(progress);
  if (p < 0.24) return 'arrival';
  if (p < 0.58) return 'ppf-sweep';
  if (p < 0.84) return 'brand-reveal';
  if (p < 1) return 'exit';
  return 'done';
}

/**
 * Computes the horizontal PPF film sweep percentage (0 to 100)
 * strictly mapped across the `ppf-sweep` window (0.20 -> 0.60)
 * so the orange application beam and clipped gloss layer stay locked.
 */
export function calculateSweepPercent(progress: number): number {
  const p = clamp01(progress);
  const start = 0.2;
  const end = 0.6;
  if (p <= start) return 0;
  if (p >= end) return 100;
  const localT = (p - start) / (end - start);
  return Math.round(easeInOutCubic(localT) * 1000) / 10;
}

/**
 * Computes the arriving car's horizontal offset (px) and scale.
 */
export function calculateCarTransform(progress: number): {
  translateXPercent: number;
  scale: number;
  opacity: number;
} {
  const p = clamp01(progress);
  const arrivalT = clamp01(p / 0.34);
  const eased = easeOutCubic(arrivalT);

  const exitT = p > 0.84 ? clamp01((p - 0.84) / 0.16) : 0;
  const exitScale = easeInOutCubic(exitT) * 0.04;

  return {
    translateXPercent: (1 - eased) * 18,
    scale: 1.12 - eased * 0.12 + exitScale,
    opacity: clamp01(p / 0.12),
  };
}
