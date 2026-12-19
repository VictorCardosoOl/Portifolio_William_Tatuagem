import test from 'node:test';
import assert from 'node:assert/strict';
import {
  lenisExponentialEasing,
  computeMagneticOffset,
  computeSwipePower,
  computeNavbarVisibility,
  shouldShowBackToTop,
} from './motionTokens';

test('lenisExponentialEasing starts at ~0 and clamps at 1', () => {
  assert.equal(lenisExponentialEasing(1), 1);
  assert.ok(lenisExponentialEasing(0) >= 0 && lenisExponentialEasing(0) < 0.01);
  assert.ok(lenisExponentialEasing(0.5) > 0.95);
});

test('computeMagneticOffset computes proportional displacement from center', () => {
  const rect = { left: 100, top: 200, width: 100, height: 50 };
  const center = computeMagneticOffset(150, 225, rect, 0.3);
  assert.deepEqual(center, { x: 0, y: 0 });

  const shifted = computeMagneticOffset(200, 250, rect, 0.3);
  assert.equal(Math.round(shifted.x), 15);
  assert.equal(Math.round(shifted.y), 8);
});

test('computeSwipePower preserves direction sign and velocity magnitude', () => {
  assert.equal(computeSwipePower(-100, -500), -50000);
  assert.equal(computeSwipePower(100, 500), 50000);
});

test('computeNavbarVisibility obeys hero auto-hide, scroll direction, and 80px proximity trigger', () => {
  // Hidden in hero when mouse is away from top
  assert.equal(
    computeNavbarVisibility({
      scrollY: 200,
      prevScrollY: 180,
      innerHeight: 900,
      pointerY: 400,
      isOpen: false,
    }),
    false
  );

  // Proximity trigger reveals navbar even inside hero
  assert.equal(
    computeNavbarVisibility({
      scrollY: 200,
      prevScrollY: 180,
      innerHeight: 900,
      pointerY: 50,
      isOpen: false,
    }),
    true
  );

  // Scrolling down past hero hides navbar
  assert.equal(
    computeNavbarVisibility({
      scrollY: 1200,
      prevScrollY: 1100,
      innerHeight: 900,
      pointerY: 400,
      isOpen: false,
    }),
    false
  );

  // Scrolling up past hero reveals navbar
  assert.equal(
    computeNavbarVisibility({
      scrollY: 1050,
      prevScrollY: 1200,
      innerHeight: 900,
      pointerY: 400,
      isOpen: false,
    }),
    true
  );

  // Always visible when menu drawer is open
  assert.equal(
    computeNavbarVisibility({
      scrollY: 0,
      prevScrollY: 0,
      innerHeight: 900,
      pointerY: 500,
      isOpen: true,
    }),
    true
  );
});

test('shouldShowBackToTop activates within 150px of page bottom', () => {
  assert.equal(
    shouldShowBackToTop({ scrollY: 1000, innerHeight: 900, scrollHeight: 3000 }),
    false
  );
  assert.equal(
    shouldShowBackToTop({ scrollY: 2000, innerHeight: 900, scrollHeight: 3000 }),
    true
  );
});
