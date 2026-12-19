import test from 'node:test';
import assert from 'node:assert/strict';
import { computeForwardedScrollTop, shouldForwardLeftPanelWheel } from './galleryScroll';

test('computeForwardedScrollTop clamps scroll within valid bounds', () => {
  assert.equal(
    computeForwardedScrollTop({
      currentScrollTop: 100,
      scrollHeight: 1500,
      clientHeight: 900,
      deltaY: 250,
    }),
    350
  );

  assert.equal(
    computeForwardedScrollTop({
      currentScrollTop: 500,
      scrollHeight: 1500,
      clientHeight: 900,
      deltaY: 400,
    }),
    600
  );

  assert.equal(
    computeForwardedScrollTop({
      currentScrollTop: 50,
      scrollHeight: 1500,
      clientHeight: 900,
      deltaY: -200,
    }),
    0
  );
});

test('shouldForwardLeftPanelWheel forwards on desktop when left column does not overflow', () => {
  assert.equal(
    shouldForwardLeftPanelWheel({
      isDesktopSplit: true,
      leftScrollHeight: 900,
      leftClientHeight: 900,
      leftScrollTop: 0,
      deltaY: 120,
    }),
    true
  );

  assert.equal(
    shouldForwardLeftPanelWheel({
      isDesktopSplit: false,
      leftScrollHeight: 900,
      leftClientHeight: 900,
      leftScrollTop: 0,
      deltaY: 120,
    }),
    false
  );
});

test('shouldForwardLeftPanelWheel respects internal left scrolling when overflowing, then forwards at edges', () => {
  assert.equal(
    shouldForwardLeftPanelWheel({
      isDesktopSplit: true,
      leftScrollHeight: 1100,
      leftClientHeight: 900,
      leftScrollTop: 80,
      deltaY: 100,
    }),
    false
  );

  assert.equal(
    shouldForwardLeftPanelWheel({
      isDesktopSplit: true,
      leftScrollHeight: 1100,
      leftClientHeight: 900,
      leftScrollTop: 200,
      deltaY: 100,
    }),
    true
  );

  assert.equal(
    shouldForwardLeftPanelWheel({
      isDesktopSplit: true,
      leftScrollHeight: 1100,
      leftClientHeight: 900,
      leftScrollTop: 0,
      deltaY: -100,
    }),
    true
  );
});
