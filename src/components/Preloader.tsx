'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TEXTOS_GERAIS } from '@/config/data';

const SESSION_KEY = 'wsiqueira_preloader_seen_v1';

const Preloader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let isCancelled = false;
    let ctx: { revert: () => void } | null = null;

    // Hard failsafe so the preloader can never trap the viewport
    const hardFailsafe = window.setTimeout(() => {
      if (!isCancelled) setIsVisible(false);
    }, 3400);

    // Dynamic GSAP import keeps initial bundle lean
    import('gsap').then(({ default: gsap }) => {
      if (isCancelled || !containerRef.current) return;
      gsap.ticker.wake();

      const progressObj = { value: 0 };

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            if (!isCancelled) {
              setIsVisible(false);
            }
          },
        });

        // 1. Top and bottom 1px architectural lines expand
        tl.fromTo(
          [topLineRef.current, bottomLineRef.current],
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
          0
        );

        // 2. Top monospaced label rises in
        tl.fromTo(
          labelRef.current,
          { y: 6, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
          0.18
        );

        // 3. Monogram / brand reveals from soft blur -> sharp obsidian
        tl.fromTo(
          brandRef.current,
          { y: 40, opacity: 0, filter: 'blur(12px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' },
          0.32
        );

        // 4. 1px progress rail + 000 -> 100 tabular counter in parallel
        tl.fromTo(
          barRef.current,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 1.0, ease: 'power2.inOut' },
          0.55
        );

        tl.to(
          progressObj,
          {
            value: 100,
            duration: 1.0,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(Math.round(progressObj.value)).padStart(3, '0');
              }
            },
          },
          0.55
        );

        // 5. Breath of 0.2s, then dramatic clip-path curtain exit upward
        tl.to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.85,
            ease: 'power4.inOut',
          },
          1.75
        );
      }, containerRef);
    });

    return () => {
      isCancelled = true;
      window.clearTimeout(hardFailsafe);
      ctx?.revert();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="cinematic-preloader"
      className="fixed inset-0 z-[9999] w-full h-[100dvh] bg-[#F4F3F0] text-[#0B0B0C] flex flex-col justify-between p-6 md:p-12 overflow-hidden pointer-events-none"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Top 1px Architectural Hairline & Monospaced Label */}
      <div className="w-full space-y-4">
        <div ref={topLineRef} className="w-full h-[1px] bg-[#0B0B0C]/15 origin-left" />
        <div
          ref={labelRef}
          className="flex justify-between items-center font-mono text-[10px] tracking-[0.18em] uppercase text-[#55555E] tabular-nums"
        >
          <span>{TEXTOS_GERAIS.marca}</span>
          <span>São Paulo · Est. 2018</span>
        </div>
      </div>

      {/* Center Brand Monogram Reveal */}
      <div className="flex flex-col items-center justify-center text-center px-4">
        <div ref={brandRef} className="will-change-transform">
          <span className="font-serif italic font-light text-5xl sm:text-7xl md:text-8xl tracking-tight text-[#0B0B0C] block leading-none">
            {TEXTOS_GERAIS.marca}
          </span>
          <span className="mt-4 block font-mono text-[10px] tracking-[0.22em] uppercase text-[#55555E]">
            Permanência &amp; Matéria
          </span>
        </div>
      </div>

      {/* Bottom Counter & 1px Rose Gradient Progress Rail */}
      <div className="w-full space-y-4">
        <div className="flex justify-between items-end">
          <span
            ref={counterRef}
            className="font-mono text-3xl md:text-5xl font-light tracking-tight text-[#0B0B0C] tabular-nums"
          >
            000
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#55555E]">
            Editorial Experience
          </span>
        </div>
        <div className="w-full h-[1px] bg-[#0B0B0C]/12 relative overflow-hidden">
          <div ref={barRef} className="absolute inset-0 rose-gradient-line origin-left scale-x-0" />
        </div>
        <div ref={bottomLineRef} className="w-full h-[1px] bg-[#0B0B0C]/15 origin-left" />
      </div>
    </div>
  );
};

export default Preloader;
