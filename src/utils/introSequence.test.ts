import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCarTransform,
  calculateSweepPercent,
  getIntroPhase,
  shouldSkipIntro,
} from './introSequence';

test('shouldSkipIntro respects autostart and reduced motion only (plays every visit)', () => {
  assert.equal(
    shouldSkipIntro({ search: '?autostart=1', prefersReducedMotion: false }),
    true
  );
  assert.equal(
    shouldSkipIntro({ search: '', prefersReducedMotion: true }),
    true
  );
  assert.equal(
    shouldSkipIntro({ search: '', prefersReducedMotion: false }),
    false
  );
});

test('getIntroPhase progresses cleanly through arrival, ppf-sweep, brand-reveal, exit, and done', () => {
  assert.equal(getIntroPhase(0), 'arrival');
  assert.equal(getIntroPhase(0.15), 'arrival');
  assert.equal(getIntroPhase(0.35), 'ppf-sweep');
  assert.equal(getIntroPhase(0.65), 'brand-reveal');
  assert.equal(getIntroPhase(0.9), 'exit');
  assert.equal(getIntroPhase(1), 'done');
});

test('calculateSweepPercent is monotonic from 0 to 100 across PPF sweep window', () => {
  assert.equal(calculateSweepPercent(0), 0);
  assert.equal(calculateSweepPercent(0.2), 0);
  const mid = calculateSweepPercent(0.4);
  assert.ok(mid > 45 && mid < 55);
  assert.equal(calculateSweepPercent(0.6), 100);
  assert.equal(calculateSweepPercent(0.95), 100);
});

test('calculateCarTransform glides in from right and settles at scale 1 and translateX 0', () => {
  const start = calculateCarTransform(0);
  const settled = calculateCarTransform(0.5);
  assert.ok(start.translateXPercent > 15);
  assert.ok(start.scale > 1.05);
  assert.equal(settled.translateXPercent, 0);
  assert.equal(settled.scale, 1);
  assert.equal(settled.opacity, 1);
});
