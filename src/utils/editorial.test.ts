import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDITORIAL_ROSE_DOTS,
  formatEditorialSectionLabel,
  formatSanitizedSize,
  getMenuOffscreenOffset,
} from './editorial';

test('getMenuOffscreenOffset returns correct closed transform offset', () => {
  assert.equal(getMenuOffscreenOffset('right'), 100);
  assert.equal(getMenuOffscreenOffset('left'), -100);
});

test('formatEditorialSectionLabel formats archival numbered dividers', () => {
  assert.equal(formatEditorialSectionLabel(1, 'Portfólio'), '01 — PORTFÓLIO');
  assert.equal(formatEditorialSectionLabel(12, 'Contato'), '12 — CONTATO');
  assert.equal(formatEditorialSectionLabel(0, 'Estúdio'), '00 — ESTÚDIO');
});

test('formatSanitizedSize handles unsure, empty, clamped, and valid cm values', () => {
  assert.equal(
    formatSanitizedSize('20', true),
    'não tenho certeza do tamanho exato ainda (preciso de ajuda para medir)'
  );
  assert.equal(formatSanitizedSize('', false), 'aproximadamente 10 a 15 cm');
  assert.equal(formatSanitizedSize('0', false), '1 cm');
  assert.equal(formatSanitizedSize('500', false), '120 cm');
  assert.equal(formatSanitizedSize('18', false), '18 cm');
});

test('EDITORIAL_ROSE_DOTS contains three light-to-deeper rose hex tones', () => {
  assert.equal(EDITORIAL_ROSE_DOTS.length, 3);
  for (const hex of EDITORIAL_ROSE_DOTS) {
    assert.match(hex, /^#[0-9A-F]{6}$/i);
  }
});
