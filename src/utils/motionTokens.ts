export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_CINEMATIC = [0.76, 0, 0.24, 1] as const;

export const SPRING_MAGNETIC = { damping: 15, stiffness: 150, mass: 0.1 } as const;
export const SPRING_TILT = { damping: 20, stiffness: 200, mass: 0.5 } as const;
export const SPRING_SCROLL_PROGRESS = { stiffness: 100, damping: 30, restDelta: 0.001 } as const;
export const SPRING_MODAL_ENTER = { type: 'spring' as const, damping: 30, stiffness: 300, mass: 1 };
export const TWEEN_MODAL_EXIT = { type: 'tween' as const, duration: 0.4, ease: 'easeInOut' as const };
export const SPRING_GALLERY_SWIPE = { type: 'spring' as const, stiffness: 300, damping: 30 };
export const SPRING_TEXT_REVEAL = { type: 'spring' as const, damping: 12, stiffness: 100 };

export const LENIS_GLOBAL_CONFIG = {
  duration: 1.5,
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  smoothWheel: true,
  wheelMultiplier: 0.9,
  touchMultiplier: 1.5,
};

export const LENIS_MODAL_CONFIG = {
  duration: 1.2,
  orientation: 'vertical' as const,
  gestureOrientation: 'vertical' as const,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
};

export function lenisExponentialEasing(t: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function computeMagneticOffset(
  pointerX: number,
  pointerY: number,
  rect: RectBounds,
  strength = 0.3
): { x: number; y: number } {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  return {
    x: (pointerX - centerX) * strength,
    y: (pointerY - centerY) * strength,
  };
}

export function computeSwipePower(offsetX: number, velocityX: number): number {
  return Math.abs(offsetX) * velocityX;
}

export interface NavbarVisibilityParams {
  scrollY: number;
  prevScrollY: number;
  innerHeight: number;
  pointerY: number | null;
  isOpen: boolean;
  isTouchViewport?: boolean;
}

/**
 * Heavy Luxury scroll-aware navbar visibility:
 * - Always visible when menu is open or pointer is within 80px of top edge.
 * - On touch viewports near the very top (< 60px), remains reachable for navigation.
 * - Otherwise auto-hides inside the Hero (scrollY < innerHeight * 0.8) and while scrolling down.
 * - Reappears cleanly when scrolling up.
 */
export function computeNavbarVisibility({
  scrollY,
  prevScrollY,
  innerHeight,
  pointerY,
  isOpen,
  isTouchViewport = false,
}: NavbarVisibilityParams): boolean {
  if (isOpen) return true;
  if (pointerY !== null && pointerY <= 80) return true;
  if (isTouchViewport && scrollY < 60) return true;
  if (scrollY < innerHeight * 0.8) return false;
  if (scrollY > prevScrollY) return false;
  return true;
}

export function shouldShowBackToTop(params: {
  scrollY: number;
  innerHeight: number;
  scrollHeight: number;
  thresholdPx?: number;
}): boolean {
  const threshold = params.thresholdPx ?? 150;
  if (params.scrollHeight <= params.innerHeight) return false;
  return params.scrollY + params.innerHeight >= params.scrollHeight - threshold;
}
