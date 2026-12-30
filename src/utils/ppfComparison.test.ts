import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PPF_FINISHES,
  clampGatePercent,
  getPpfFinishById,
  pointerClientXToPercent,
} from './ppfComparison';

test('clampGatePercent bounds slider value within 0 to 100', () => {
  assert.equal(clampGatePercent(-15), 0);
  assert.equal(clampGatePercent(140), 100);
  assert.equal(clampGatePercent(42), 42);
  assert.equal(clampGatePercent(Number.NaN), 50);
});

test('pointerClientXToPercent converts pointer coordinates accurately', () => {
  assert.equal(pointerClientXToPercent(100, 100, 500), 0);
  assert.equal(pointerClientXToPercent(350, 100, 500), 50);
  assert.equal(pointerClientXToPercent(600, 100, 500), 100);
  assert.equal(pointerClientXToPercent(900, 100, 500), 100);
  assert.equal(pointerClientXToPercent(100, 100, 0), 50);
});

test('PPF_FINISHES contains gloss, matte, spray-on, and selected-panels with valid image paths', () => {
  const ids = PPF_FINISHES.map((f) => f.id);
  assert.deepEqual(ids, ['gloss', 'matte', 'spray-on', 'selected-panels']);
  for (const finish of PPF_FINISHES) {
    assert.ok(finish.image.startsWith('/src/assets/images/'));
    assert.equal(finish.durabilityEn, '5 to 10 years');
  }
  assert.equal(getPpfFinishById('matte').id, 'matte');
});
