'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useScroll } from '@/context/ScrollContext';
import { TEXTOS_GERAIS } from '@/config/data';
import { EASE_EDITORIAL } from '@/utils/motionTokens';

interface PageTransitionContextType {
  navigateToSection: (selector: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  navigateToSection: () => {},
  isTransitioning: false,
});

export const usePageTransition = () => useContext(PageTransitionContext);

export const PageTransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { scrollTo } = useScroll();
  const timersRef = useRef<number[]>([]);

  const navigateToSection = useCallback(
    (selector: string) => {
      if (typeof window === 'undefined') return;

      // Reduced motion skips the full curtain
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (selector === '#home' || selector === '#top') {
          scrollTo(0, { immediate: true, force: true });
        } else {
          scrollTo(selector, { immediate: true, force: true });
        }
        return;
      }

      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];

      setIsTransitioning(true);

      const midTimer = window.setTimeout(() => {
        if (selector === '#home' || selector === '#top') {
          scrollTo(0, { immediate: true, force: true });
        } else {
          const el = document.querySelector(selector) as HTMLElement | null;
          if (el) {
            scrollTo(el, { immediate: true, force: true });
          }
        }
      }, 480);

      const endTimer = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 680);

      timersRef.current = [midTimer, endTimer];
    },
    [scrollTo]
  );

  return (
    <PageTransitionContext.Provider value={{ navigateToSection, isTransitioning }}>
      {children}

      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="editorial-page-curtain"
            aria-hidden="true"
            initial={{ scaleY: 0, originY: 1 }}
            animate={{
              scaleY: 1,
              originY: 1,
              transition: { duration: 0.72, ease: EASE_EDITORIAL },
            }}
            exit={{
              scaleY: 0,
              originY: 0,
              transition: { duration: 0.72, ease: EASE_EDITORIAL },
            }}
            className="fixed inset-0 z-[9995] bg-[#0B0B0C] flex items-center justify-center pointer-events-none will-change-transform"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line" />
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.22, transition: { duration: 0.45, ease: EASE_EDITORIAL } }}
              exit={{ y: -20, opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
              className="font-serif italic text-4xl md:text-6xl tracking-[0.18em] uppercase text-[#F4F3F0] select-none"
            >
              {TEXTOS_GERAIS.marca}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
};

export default PageTransitionProvider;
