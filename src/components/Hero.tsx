'use client';
/**
 * @component Hero
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @signature vc_f7d89e2a_cunyha_77440146
 */
import React, { useRef } from 'react';
import { TEXTOS_GERAIS } from '@/config/data';
import { dispatchAppEvent } from '@/utils/events';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline();

        // 1. Texto lateral entra suavemente
        tl.fromTo(
          '.hero-anim-text',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power4.out', delay: 0.2 }
        );

        // 2. Linha decorativa expande
        tl.fromTo(
          '.anim-line',
          { scaleX: 0, transformOrigin: 'right center' },
          { scaleX: 1, duration: 1, ease: 'expo.out' },
          '-=0.6'
        );

        // 3. Parallax físico no scroll (acelerado por GPU, sem blur caro)
        if (titleRef.current) {
          gsap.to(titleRef.current, {
            yPercent: 45,
            opacity: 0,
            scale: 0.94,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleOpenBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatchAppEvent('open-whatsapp-modal', { contexto: 'Hero Principal' });
  };

  return (
    <header
      id="home"
      ref={containerRef}
      className="relative min-h-[100dvh] w-full flex flex-col justify-end overflow-hidden bg-background-light dark:bg-background-dark text-primary dark:text-gray-100 transition-colors duration-500 pb-safe-bottom"
    >
      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#E5E0DC] via-transparent to-transparent opacity-40 pointer-events-none"></div>

      {/* RIGHT SIDE: Narrative Text */}
      <div
        ref={textWrapperRef}
        className="absolute top-[15%] right-[5%] md:top-[25%] md:right-[6%] z-10 w-full max-w-[280px] md:max-w-md text-right px-6 md:px-0"
      >
        <div className="overflow-hidden">
          <p className="hero-anim-text font-sans text-sm md:text-base leading-relaxed tracking-wide font-light text-gray-800 dark:text-gray-300">
            {TEXTOS_GERAIS.heroTextoDescritivo}
          </p>
        </div>
        <div className="mt-6 h-px w-1/2 bg-primary dark:bg-white ml-auto anim-line"></div>
        <div className="hero-anim-text mt-8 flex justify-end">
          <button
            type="button"
            onClick={handleOpenBooking}
            className="inline-flex items-center gap-2 bg-ink-black dark:bg-white text-paper-light dark:text-ink-black px-6 py-3 font-sans text-xs uppercase tracking-widest font-bold hover:bg-ink-dark transition-colors cursor-pointer"
            data-tracking="hero-cta-agendamento"
          >
            Agendar Sessão
          </button>
        </div>
      </div>

      {/* MAIN TITLE: Mask Container */}
      <div className="relative w-full overflow-hidden select-none z-0 leading-none pb-4 md:pb-0">
        <h1
          ref={titleRef}
          className="font-sans font-black text-[23vw] md:text-[24vw] tracking-tighter text-primary dark:text-white leading-[0.8] text-center w-full will-change-transform origin-bottom"
        >
          {TEXTOS_GERAIS.heroTituloPrincipal}
        </h1>
      </div>
    </header>
  );
};

export default Hero;
