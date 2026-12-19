import { useState, useEffect, useRef } from 'react';
import { computeNavbarVisibility } from '@/utils/motionTokens';

interface UseSmartScrollOptions {
  open: boolean;
}

/**
 * Heavy Luxury scroll-aware navbar visibility hook:
 * - Auto-hides inside Hero (< 80% viewport height) and when scrolling down.
 * - Reappears smoothly when scrolling up.
 * - Mouse proximity trigger: clientY <= 80 reveals navbar immediately.
 */
export function useSmartScroll({ open }: UseSmartScrollOptions): boolean {
  const [isVisible, setIsVisible] = useState(false);
  const pointerYRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastScrollYRef.current = window.scrollY;

    const isTouchViewport = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

    const evaluate = (scrollY: number, prevScrollY: number) => {
      const next = computeNavbarVisibility({
        scrollY,
        prevScrollY,
        innerHeight: window.innerHeight,
        pointerY: pointerYRef.current,
        isOpen: open,
        isTouchViewport,
      });
      setIsVisible(next);
    };

    evaluate(window.scrollY, window.scrollY);

    let isTicking = false;
    const onScroll = () => {
      if (isTicking) return;
      isTicking = true;
      window.requestAnimationFrame(() => {
        const currentY = window.scrollY;
        evaluate(currentY, lastScrollYRef.current);
        lastScrollYRef.current = currentY;
        isTicking = false;
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      const wasNearTop = pointerYRef.current !== null && pointerYRef.current <= 80;
      const isNearTop = e.clientY <= 80;
      pointerYRef.current = e.clientY;
      if (wasNearTop !== isNearTop) {
        evaluate(window.scrollY, lastScrollYRef.current);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [open]);

  return open ? true : isVisible;
}

/**
 * Hook reutilizável e throttled via RAF para detectar se o scroll ultrapassou um limite em pixels.
 */
export function useScrollThreshold(threshold = 500): boolean {
  const [isPastThreshold, setIsPastThreshold] = useState(false);

  useEffect(() => {
    let isTicking = false;

    const checkScroll = () => {
      setIsPastThreshold(window.scrollY > threshold);
      isTicking = false;
    };

    const onScroll = () => {
      if (!isTicking) {
        window.requestAnimationFrame(checkScroll);
        isTicking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    checkScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return isPastThreshold;
}
