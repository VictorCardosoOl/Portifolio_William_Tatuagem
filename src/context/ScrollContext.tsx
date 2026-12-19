'use client';

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LENIS_GLOBAL_CONFIG, lenisExponentialEasing } from '@/utils/motionTokens';

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextType {
  lenis: Lenis | null;
  stopScroll: () => void;
  startScroll: () => void;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { immediate?: boolean; force?: boolean; duration?: number; offset?: number }
  ) => void;
}

const ScrollContext = createContext<ScrollContextType>({
  lenis: null,
  stopScroll: () => {},
  startScroll: () => {},
  scrollTo: () => {},
});

export const useScroll = () => useContext(ScrollContext);
export const useLenis = () => useContext(ScrollContext).lenis;

export const ScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenisInstance = new Lenis({
      ...LENIS_GLOBAL_CONFIG,
      easing: lenisExponentialEasing,
    });

    lenisRef.current = lenisInstance;
    setLenis(lenisInstance);

    if (lockCountRef.current > 0) {
      lenisInstance.stop();
    }

    // Bridge Lenis <-> GSAP ScrollTrigger
    const onLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenisInstance.on('scroll', onLenisScroll);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value?: number) {
        if (typeof value === 'number') {
          lenisInstance.scrollTo(value, { immediate: true, force: true });
        }
        return lenisInstance.scroll ?? window.scrollY;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenisInstance.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(rafId);
      lenisInstance.off('scroll', onLenisScroll);
      lenisInstance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const stopScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
    }
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { immediate?: boolean; force?: boolean; duration?: number; offset?: number }
    ) => {
      const instance = lenisRef.current;
      if (instance) {
        instance.scrollTo(target, {
          duration: options?.duration ?? 1.5,
          immediate: options?.immediate ?? false,
          force: options?.force ?? false,
          offset: options?.offset ?? 0,
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'instant' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: options?.immediate ? 'instant' : 'smooth' });
      } else {
        target.scrollIntoView({ behavior: options?.immediate ? 'instant' : 'smooth' });
      }
    },
    []
  );

  return (
    <ScrollContext.Provider value={{ lenis, stopScroll, startScroll, scrollTo }}>
      {children}
    </ScrollContext.Provider>
  );
};
