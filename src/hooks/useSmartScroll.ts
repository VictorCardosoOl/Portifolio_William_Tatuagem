import { useState, useEffect } from 'react';

interface UseSmartScrollOptions {
  open: boolean;
  threshold?: number;
}

/**
 * Hook otimizado com requestAnimationFrame para ocultar/exibir a navbar conforme a direção do scroll.
 */
export function useSmartScroll({ open, threshold = 50 }: UseSmartScrollOptions): boolean {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let isTicking = false;

    const updateNavbar = () => {
      const currentScrollY = window.scrollY;

      if (open) {
        setIsVisible(true);
        isTicking = false;
        return;
      }

      if (currentScrollY < threshold) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
      isTicking = false;
    };

    const onScroll = () => {
      if (!isTicking) {
        window.requestAnimationFrame(updateNavbar);
        isTicking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open, threshold]);

  return isVisible;
}

/**
 * Hook reutilizável e throttled via RAF para detectar se o scroll ultrapassou um limite em pixels.
 */
export function useScrollThreshold(threshold = 80): boolean {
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
