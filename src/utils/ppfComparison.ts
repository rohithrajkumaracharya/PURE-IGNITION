export function clampGatePercent(value: number): number {
  if (Number.isNaN(value)) return 50;
  return Math.max(0, Math.min(100, value));
}

export function pointerClientXToPercent(
  clientX: number,
  rectLeft: number,
  rectWidth: number
): number {
  if (rectWidth <= 0) return 50;
  return clampGatePercent(((clientX - rectLeft) / rectWidth) * 100);
}

export function getPpfFinishById(id: PpfFinishId): PpfFinishMeta {
  return PPF_FINISHES.find((f) => f.id === id) ?? PPF_FINISHES[0];
}
