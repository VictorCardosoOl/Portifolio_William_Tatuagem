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
import { RoseMicroDots } from './RoseMicroDots';
import { Magnetic } from './ui/Magnetic';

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
      className="relative min-h-[100dvh] w-full flex flex-col justify-end overflow-hidden bg-[#F4F3F0] text-[#0B0B0C] pb-safe-bottom"
    >
      {/* Granular Soft-Pink Editorial Aura (Asymmetric Right) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <img
          src="/textures/hero-soft-pink-aura.jpg"
          alt=""
          decoding="async"
          className="w-full h-full object-cover object-right opacity-90"
        />
        {/* Alabaster left veil to guarantee maximum typography contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(102deg, #F4F3F0 0%, rgba(244, 243, 240, 0.90) 32%, rgba(244, 243, 240, 0.28) 64%, rgba(244, 243, 240, 0.04) 100%)',
          }}
        />
        {/* Soft bottom melt into next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background: 'linear-gradient(180deg, rgba(244, 243, 240, 0) 0%, #F4F3F0 100%)',
          }}
        />
      </div>

      {/* RIGHT SIDE: Narrative Text (Exact original layout preserved) */}
      <div
        ref={textWrapperRef}
        className="absolute top-[15%] right-[5%] md:top-[25%] md:right-[6%] z-10 w-full max-w-[280px] md:max-w-md text-right px-6 md:px-0"
      >
        <div className="hero-anim-text flex justify-end mb-4">
          <RoseMicroDots />
        </div>
        <div className="overflow-hidden">
          <p className="hero-anim-text font-sans text-sm md:text-base leading-relaxed tracking-wide font-normal text-[#0B0B0C]/85">
            {TEXTOS_GERAIS.heroTextoDescritivo}
          </p>
        </div>
        <div className="mt-6 h-[2px] w-1/2 rose-gradient-line ml-auto anim-line"></div>
        <div className="hero-anim-text mt-8 flex justify-end">
          <Magnetic strength={0.28}>
            <button
              type="button"
              onClick={handleOpenBooking}
              className="inline-flex items-center gap-2 bg-[#0B0B0C] text-white px-7 py-3 min-h-[44px] rounded-full font-sans text-xs uppercase tracking-widest font-semibold hover:bg-[#222226] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 whitespace-nowrap cursor-pointer"
              data-tracking="hero-cta-agendamento"
            >
              Agendar Sessão
            </button>
          </Magnetic>
        </div>
      </div>

      {/* MAIN TITLE: Mask Container (Exact original layout preserved) */}
      <div className="relative w-full overflow-hidden select-none z-10 leading-none pb-4 md:pb-0">
        <h1
          ref={titleRef}
          className="font-sans font-black text-[23vw] md:text-[24vw] tracking-tighter text-[#0B0B0C] leading-[0.8] text-center w-full will-change-transform origin-bottom"
        >
          {TEXTOS_GERAIS.heroTituloPrincipal}
        </h1>
      </div>
    </header>
  );
};

export default Hero;
