import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeStickyProgress,
  computeHorizontalTrackOffset,
  computePageScrollPercent,
  computeDiagonalLayerPose,
  getActiveChapterIndex,
} from './scrollChoreography.ts';

test('clamp01 bounds numbers and handles NaN', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeStickyProgress advances smoothly from 0 to 1 through pinned stage', () => {
  assert.equal(
    computeStickyProgress({ sectionTop: 64, sectionHeight: 2000, viewportHeight: 900, stickyOffset: 64 }),
    0
  );
  const mid = computeStickyProgress({
    sectionTop: 64 - (2000 - (900 - 64)) / 2,
    sectionHeight: 2000,
    viewportHeight: 900,
    stickyOffset: 64,
  });
  assert.ok(Math.abs(mid - 0.5) < 0.001);
  assert.equal(
    computeStickyProgress({ sectionTop: -1800, sectionHeight: 2000, viewportHeight: 900, stickyOffset: 64 }),
    1
  );
});

test('computeHorizontalTrackOffset stays within 0 and -(trackWidth - containerWidth)', () => {
  assert.equal(computeHorizontalTrackOffset(0, 2600, 1200), 0);
  assert.equal(computeHorizontalTrackOffset(1, 2600, 1200), -1400);
  assert.equal(computeHorizontalTrackOffset(0.5, 2600, 1200), -700);
  assert.equal(computeHorizontalTrackOffset(0.7, 900, 1200), 0);
});

test('computePageScrollPercent returns bounded integer percentage', () => {
  assert.equal(computePageScrollPercent(0, 4000, 900), 0);
  assert.equal(computePageScrollPercent(1550, 4000, 900), 50);
  assert.equal(computePageScrollPercent(3100, 4000, 900), 100);
  assert.equal(computePageScrollPercent(5000, 4000, 900), 100);
});

test('computeDiagonalLayerPose fans cards out from hidden center to spread targets', () => {
  const start = computeDiagonalLayerPose(0, 0);
  const end = computeDiagonalLayerPose(1, 0);
  assert.equal(start.opacity, 0);
  assert.equal(start.xPercent, 0);
  assert.equal(end.opacity, 1);
  assert.ok(end.xPercent < -120);
  assert.ok(end.yPercent < -70);
  assert.ok(end.scale > start.scale);
});

test('getActiveChapterIndex tracks the latest chapter passing trigger line', () => {
  assert.equal(getActiveChapterIndex([0, 900, 2500, 4000], 200), 0);
  assert.equal(getActiveChapterIndex([-900, 120, 1400, 2800], 220), 1);
  assert.equal(getActiveChapterIndex([-3000, -1800, -400, 150], 220), 3);
});
