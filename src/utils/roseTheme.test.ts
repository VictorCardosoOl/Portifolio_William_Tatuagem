import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SOFT_ROSE_DOTS,
  SOFT_ROSE_LINEAR_GRADIENT,
  SOFT_ROSE_PALETTE,
  getMenuOffscreenOffset,
  formatSanitizedTattooSize,
} from './roseTheme';

test('soft rose palette uses strictly light-only alabaster and soft pink tones', () => {
  assert.equal(SOFT_ROSE_PALETTE.alabaster, '#F4F3F0');
  assert.equal(SOFT_ROSE_PALETTE.obsidian, '#0B0B0C');
  assert.equal(SOFT_ROSE_DOTS.length, 3);
  assert.deepEqual([...SOFT_ROSE_DOTS], ['#F9DCE6', '#F0B6CA', '#DF86A7']);
  assert.match(SOFT_ROSE_LINEAR_GRADIENT, /#F9DCE6.*#F0B6CA.*#DF86A7/);
});

test('getMenuOffscreenOffset returns correct offscreen percentage for menu side', () => {
  assert.equal(getMenuOffscreenOffset('right'), 100);
  assert.equal(getMenuOffscreenOffset('left'), -100);
});

test('formatSanitizedTattooSize clamps valid numbers and handles unsure/empty states', () => {
  assert.equal(
    formatSanitizedTattooSize('20', true),
    'não tenho certeza do tamanho exato ainda (preciso de ajuda para medir)'
  );
  assert.equal(formatSanitizedTattooSize('', false), 'aproximadamente 10 a 15 cm');
  assert.equal(formatSanitizedTattooSize('15', false), '15 cm');
  assert.equal(formatSanitizedTattooSize('0', false), '1 cm');
  assert.equal(formatSanitizedTattooSize('300', false), '120 cm');
});

test('SECTION_AURA_SEQUENCE strictly alternates opposite sides down the entire page', async () => {
  const { SECTION_AURA_SEQUENCE, getAuraImageTransform, getAuraSideVeilGradient } = await import(
    './roseTheme'
  );
  assert.equal(SECTION_AURA_SEQUENCE[0].side, 'right');
  for (let i = 1; i < SECTION_AURA_SEQUENCE.length; i++) {
    assert.notEqual(
      SECTION_AURA_SEQUENCE[i].side,
      SECTION_AURA_SEQUENCE[i - 1].side,
      `Expected ${SECTION_AURA_SEQUENCE[i].id} to be on opposite side of ${SECTION_AURA_SEQUENCE[i - 1].id}`
    );
  }
  assert.equal(getAuraImageTransform('right', false), 'none');
  assert.equal(getAuraImageTransform('left', false), 'scale(-1, 1)');
  assert.equal(getAuraImageTransform('left', true), 'scale(-1, -1)');
  assert.match(getAuraSideVeilGradient('right'), /^linear-gradient\(102deg, #F4F3F0/);
  assert.match(getAuraSideVeilGradient('left'), /^linear-gradient\(258deg, #F4F3F0/);
});

