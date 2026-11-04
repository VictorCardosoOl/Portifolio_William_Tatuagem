'use client';

import React, { createContext, useContext, useRef, useEffect, useState, useCallback } from 'react';
import { ReactLenis, useLenis, type LenisRef } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextType {
  stopScroll: () => void;
  startScroll: () => void;
}

const ScrollContext = createContext<ScrollContextType>({
  stopScroll: () => {},
  startScroll: () => {},
});

export const useScroll = () => useContext(ScrollContext);

const ScrollSync: React.FC = () => {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
};

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<LenisRef>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const stopScroll = useCallback(() => {
    lenisRef.current?.lenis?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lenisRef.current?.lenis?.start();
  }, []);

  if (prefersReducedMotion) {
    return (
      <ScrollContext.Provider value={{ stopScroll, startScroll }}>
        {children}
      </ScrollContext.Provider>
    );
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 2,
      }}
    >
      <ScrollSync />
      <ScrollContext.Provider value={{ stopScroll, startScroll }}>
        {children}
      </ScrollContext.Provider>
    </ReactLenis>
  );
};
