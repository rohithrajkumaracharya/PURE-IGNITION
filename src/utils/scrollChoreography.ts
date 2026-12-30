export interface ChapterItem {
  id: string;
  labelKey: 'intro' | 'layers' | 'services' | 'compare' | 'process' | 'faq' | 'contact';
}

export const PAGE_CHAPTERS: readonly ChapterItem[] = [
  { id: 'top', labelKey: 'intro' },
  { id: 'layers', labelKey: 'layers' },
  { id: 'services', labelKey: 'services' },
  { id: 'compare', labelKey: 'compare' },
  { id: 'process', labelKey: 'process' },
  { id: 'faq', labelKey: 'faq' },
  { id: 'contact', labelKey: 'contact' },
] as const;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

/**
 * Computes normalized 0..1 progress through a sticky scroll section.
 * Progress is 0 when the section top hits stickyOffset, and 1 when its
 * bottom aligns with the bottom of the sticky viewport.
 */
export function computeStickyProgress(params: {
  sectionTop: number;
  sectionHeight: number;
  viewportHeight: number;
  stickyOffset?: number;
}): number {
  const stickyOffset = params.stickyOffset ?? 0;
  const scrollableDistance = params.sectionHeight - (params.viewportHeight - stickyOffset);
  if (scrollableDistance <= 0) return 0;
  return clamp01((stickyOffset - params.sectionTop) / scrollableDistance);
}

/**
 * Computes horizontal translateX offset in pixels (<= 0) for a sticky card track.
 */
export function computeHorizontalTrackOffset(
  progress: number,
  trackWidth: number,
  containerWidth: number
): number {
  const maxTravel = Math.max(0, trackWidth - containerWidth);
  const val = -easeInOutCubic(progress) * maxTravel;
  return val === 0 ? 0 : val;
}

/**
 * Returns the overall page scroll percentage rounded to 0..100.
 */
export function computePageScrollPercent(
  scrollY: number,
  docScrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(0, docScrollHeight - viewportHeight);
  if (maxScroll <= 0) return 0;
  return Math.round(clamp01(scrollY / maxScroll) * 100);
}

export interface LayerCardPose {
  xPercent: number;
  yPercent: number;
  scale: number;
  rotateDeg: number;
  opacity: number;
}

const LAYER_TARGETS: ReadonlyArray<{
  x: number;
  y: number;
  rotate: number;
}> = [
  { x: -165, y: -96, rotate: -5.5 },
  { x: 162, y: -92, rotate: 5 },
  { x: 0, y: 0, rotate: 0 },
  { x: -158, y: 98, rotate: 4.5 },
  { x: 166, y: 94, rotate: -4.8 },
];

/**
 * Calculates fan-out pose for one of the 5 diagonal Protection Layer cards
 * based on sticky section progress (0..1).
 */
export function computeDiagonalLayerPose(
  progress: number,
  index: number
): LayerCardPose {
  const target = LAYER_TARGETS[index] ?? { x: 0, y: 0, rotate: 0 };
  const p = clamp01(progress);
  // Cards stay slightly clustered until curtains start parting, then fan outward cleanly
  const spread = easeOutCubic(clamp01((p - 0.12) / 0.62));
  const opacity = clamp01((p - 0.08) / 0.22);
  const scale = index === 2 ? 0.72 + spread * 0.34 : 0.56 + spread * 0.44;

  return {
    xPercent: target.x * spread || 0,
    yPercent: target.y * spread || 0,
    scale,
    rotateDeg: target.rotate * spread || 0,
    opacity,
  };
}

/**
 * Determines which chapter index is active given section viewport tops.
 */
export function getActiveChapterIndex(
  sectionTops: number[],
  triggerY: number
): number {
  let active = 0;
  for (let i = 0; i < sectionTops.length; i++) {
    if (sectionTops[i] <= triggerY) {
      active = i;
    }
  }
  return active;
}
