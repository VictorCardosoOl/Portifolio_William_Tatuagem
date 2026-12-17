'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TEXTOS_GERAIS } from '@/config/data';
import gsap from 'gsap';

const Preloader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const svgPathRef = useRef<SVGPathElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  // Failsafe independente para garantir que o Preloader nunca congele a tela no cold start
  useEffect(() => {
    const hardFailsafe = window.setTimeout(() => {
      setIsVisible(false);
    }, 1850);

    return () => {
      window.clearTimeout(hardFailsafe);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(false);
      return;
    }

    let isCancelled = false;
    let rafId = 0;

    // Garante que o ticker do GSAP esteja ativo no primeiro acesso a frio
    gsap.ticker.wake();

    const durationMs = 750;
    const startTime = performance.now();

    const easeInOutCubic = (t: number): number =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    // Loop nativo via requestAnimationFrame para o contador e barra (imune a atraso de hidratação do GSAP)
    const tickCounter = (now: number) => {
      if (isCancelled) return;
      const elapsed = now - startTime;
      const rawProgress = Math.min(elapsed / durationMs, 1);
      const easedProgress = easeInOutCubic(rawProgress);
      const percent = Math.round(easedProgress * 100);

      if (counterRef.current) {
        counterRef.current.textContent = `${percent}%`;
      }
      if (barRef.current) {
        barRef.current.style.width = `${easedProgress * 100}%`;
      }

      if (rawProgress < 1) {
        rafId = window.requestAnimationFrame(tickCounter);
      }
    };

    rafId = window.requestAnimationFrame(tickCounter);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (!isCancelled) {
            setIsVisible(false);
          }
        },
      });

      if (svgPathRef.current) {
        const length = svgPathRef.current.getTotalLength();
        gsap.set(svgPathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 1,
        });

        tl.to(
          svgPathRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          0
        );
      }

      tl.to(
        '.preloader-element',
        {
          opacity: 0,
          y: -15,
          duration: 0.25,
          ease: 'power2.in',
        },
        0.6
      );

      if (containerRef.current) {
        tl.to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.55,
            ease: 'expo.inOut',
          },
          0.75
        );
      }
    }, containerRef);

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="preloader-curtain-fallback fixed inset-0 z-[100] w-full h-screen bg-[#F4F3F0] text-[#0B0B0C] flex flex-col justify-between p-6 md:p-12 overflow-hidden pointer-events-none will-change-transform"
    >
      {/* Top: Brand */}
      <div className="preloader-element flex justify-between items-start">
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold opacity-50">
          {TEXTOS_GERAIS.marca}
        </span>
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold opacity-50">
          Portfolio
        </span>
      </div>

      {/* Center: Animated Signature SVG */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96">
        <svg viewBox="0 0 300 150" className="w-full h-full overflow-visible">
          <path
            ref={svgPathRef}
            d="M 20 50 Q 50 140 80 50 T 140 50 M 160 120 Q 180 120 180 100 Q 180 80 160 80 Q 140 80 140 60 Q 140 40 160 40 Q 180 40 200 60 L 220 120"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#0B0B0C] opacity-0"
          />
        </svg>
      </div>

      {/* Bottom: Counter & Bar */}
      <div className="w-full">
        <div className="preloader-element flex justify-between items-end mb-4">
          <span ref={counterRef} className="font-serif italic text-4xl md:text-6xl font-light">
            0%
          </span>
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold opacity-50">
            Loading Experience
          </span>
        </div>

        {/* Hairline Progress Bar */}
        <div className="w-full h-[2px] bg-[#0B0B0C]/10 relative overflow-hidden">
          <div ref={barRef} className="absolute top-0 left-0 h-full rose-gradient-line w-0"></div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
