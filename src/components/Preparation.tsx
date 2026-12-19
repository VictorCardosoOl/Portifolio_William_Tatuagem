'use client';

import React, { useState, useRef } from 'react';
import { CUIDADOS_PRE, CUIDADOS_POS } from '@/config/data';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionRoseAura } from './SectionRoseAura';
import { ArchiveLine } from './ui/ArchiveLine';
import { Reveal } from './ui/Reveal';
import { Tilt } from './ui/Tilt';

gsap.registerPlugin(ScrollTrigger);

const PreparationAndAftercare: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pre' | 'pos'>('pre');
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Animação de entrada da seção inteira
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.prep-anim', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
        });
      });
    },
    { scope: containerRef }
  );

  // Animação suave de transição entre abas (sem alterar altura do layout para evitar jitter no scroll)
  useGSAP(
    () => {
      gsap.killTweensOf('.tab-content-anim');
      gsap.killTweensOf('.watermark-anim');

      // Anima o número de fundo
      gsap.fromTo(
        '.watermark-anim',
        { opacity: 0, x: 10 },
        { opacity: 0.03, x: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' }
      );

      // Anima o título e os itens com fade suave
      gsap.fromTo(
        '.tab-content-anim',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power2.out', overwrite: 'auto' }
      );
    },
    { scope: contentRef, dependencies: [activeTab] }
  );

  const activeData = activeTab === 'pre' ? CUIDADOS_PRE : CUIDADOS_POS;

  return (
    <section
      id="cuidados"
      ref={containerRef}
      className="relative w-full bg-[#F4F3F0] py-14 md:py-24 lg:py-32 px-6 sm:px-8 md:px-12 lg:px-16 border-t border-[#0B0B0C]/10"
    >
      <SectionRoseAura side="left" flipY={true} />
      <div className="relative z-10 max-w-screen-3xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-24">
        {/* Esquerda: Headers e Tabs (Exact original layout preserved) */}
        <div className="lg:w-5/12 flex flex-col gap-6 md:gap-8 lg:sticky lg:top-32 h-max">
          <ArchiveLine index="03" label="Protocolo do Estúdio" />

          <Reveal variant="clip">
            <h2 className="prep-anim font-serif italic font-light text-4xl sm:text-5xl md:text-6xl text-[#0B0B0C] leading-[1.1]">
              O Ritual da <br /> Cicatrização
            </h2>
          </Reveal>

          <p className="prep-anim font-sans text-sm md:text-base leading-relaxed tracking-wide font-light text-[#222226] max-w-sm">
            A tatuagem é uma colaboração. Metade do resultado final depende de como você respeita a
            sua tela antes e depois da sessão.
          </p>

          {/* Seletor Segmented Control para Mobile (< lg) */}
          <div className="lg:hidden flex bg-[#EAE8E2] p-1 rounded-full border border-[#0B0B0C]/10 mt-2">
            <button
              onClick={() => setActiveTab('pre')}
              type="button"
              className={`flex-1 py-3 px-4 rounded-full font-mono text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300 min-h-[44px] cursor-pointer ${
                activeTab === 'pre'
                  ? 'bg-[#0B0B0C] text-white'
                  : 'text-[#55555E] hover:text-[#0B0B0C]'
              }`}
            >
              01. Pré-Sessão
            </button>
            <button
              onClick={() => setActiveTab('pos')}
              type="button"
              className={`flex-1 py-3 px-4 rounded-full font-mono text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300 min-h-[44px] cursor-pointer ${
                activeTab === 'pos'
                  ? 'bg-[#0B0B0C] text-white'
                  : 'text-[#55555E] hover:text-[#0B0B0C]'
              }`}
            >
              02. Pós-Tatuagem
            </button>
          </div>

          {/* Tabs de Seleção Verticais (Exibidas no Desktop >= lg) */}
          <div className="hidden lg:flex prep-anim flex-col" role="tablist" aria-label="Fases do protocolo">
            <button
              onClick={() => setActiveTab('pre')}
              type="button"
              role="tab"
              aria-selected={activeTab === 'pre'}
              className={`relative text-left group flex items-center gap-6 py-6 border-b transition-all duration-300 min-h-[44px] cursor-pointer ${
                activeTab === 'pre' ? 'border-[#0B0B0C]' : 'border-[#0B0B0C]/15'
              }`}
            >
              {/* Indicador de linha ativo (2px Soft-Pink Gradient) */}
              <div
                className={`absolute left-[-1.5rem] top-1/2 -translate-y-1/2 w-[2px] rose-gradient-rail transition-all duration-300 ease-out ${
                  activeTab === 'pre' ? 'h-9 opacity-100' : 'h-0 opacity-0'
                }`}
              ></div>

              <span
                className={`font-mono text-xs font-medium tracking-[0.16em] tabular-nums transition-all duration-300 ${
                  activeTab === 'pre'
                    ? 'text-[#0B0B0C] translate-x-2'
                    : 'text-[#55555E] group-hover:text-[#0B0B0C]'
                }`}
              >
                01
              </span>
              <span
                className={`font-serif text-3xl font-light italic transition-all duration-300 ${
                  activeTab === 'pre'
                    ? 'text-[#0B0B0C] translate-x-2'
                    : 'text-[#55555E] group-hover:text-[#0B0B0C]'
                }`}
              >
                Pré-Sessão
              </span>
            </button>

            <button
              onClick={() => setActiveTab('pos')}
              type="button"
              role="tab"
              aria-selected={activeTab === 'pos'}
              className={`relative text-left group flex items-center gap-6 py-6 border-b transition-all duration-300 min-h-[44px] cursor-pointer ${
                activeTab === 'pos' ? 'border-[#0B0B0C]' : 'border-[#0B0B0C]/15'
              }`}
            >
              {/* Indicador de linha ativo (2px Soft-Pink Gradient) */}
              <div
                className={`absolute left-[-1.5rem] top-1/2 -translate-y-1/2 w-[2px] rose-gradient-rail transition-all duration-300 ease-out ${
                  activeTab === 'pos' ? 'h-9 opacity-100' : 'h-0 opacity-0'
                }`}
              ></div>

              <span
                className={`font-mono text-xs font-medium tracking-[0.16em] tabular-nums transition-all duration-300 ${
                  activeTab === 'pos'
                    ? 'text-[#0B0B0C] translate-x-2'
                    : 'text-[#55555E] group-hover:text-[#0B0B0C]'
                }`}
              >
                02
              </span>
              <span
                className={`font-serif text-3xl font-light italic transition-all duration-300 ${
                  activeTab === 'pos'
                    ? 'text-[#0B0B0C] translate-x-2'
                    : 'text-[#55555E] group-hover:text-[#0B0B0C]'
                }`}
              >
                Pós-Tatuagem
              </span>
            </button>
          </div>
        </div>

        {/* Direita: Card de Destaque com aura rosa granulada sob overlay branco translúcido */}
        <div className="lg:w-7/12 flex flex-col" ref={contentRef}>
          <Tilt maxTilt={4}>
            <div className="w-full bg-white p-6 sm:p-10 md:p-16 lg:p-20 border border-[#0B0B0C]/10 relative overflow-hidden min-h-[580px] sm:min-h-[640px] md:min-h-[720px] shadow-[0_1px_0_rgba(11,11,12,0.04)] rounded-lg flex flex-col justify-start">
              {/* Precision 2px Top Soft-Pink Gradient Accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line z-20" aria-hidden="true" />

              {/* Soft-Pink Granular Aura under Translucent White Overlay */}
              <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden="true">
                <img
                  src="/textures/hero-soft-pink-aura.jpg"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-right opacity-55"
                />
                <div className="absolute inset-0 bg-white/75" />
              </div>

              {/* Watermark Numérica */}
              <div className="watermark-anim opacity-0 absolute -top-4 -right-2 md:-top-10 md:-right-6 text-[8rem] sm:text-[12rem] md:text-[20rem] leading-none font-serif text-[#0B0B0C] select-none pointer-events-none font-thin italic z-[1]">
                0{activeTab === 'pre' ? '1' : '2'}
              </div>

              <h3 className="tab-content-anim opacity-0 font-mono text-xs tracking-[0.16em] uppercase font-medium text-[#0B0B0C] mb-8 md:mb-12 border-b border-[#0B0B0C]/10 pb-4 md:pb-6 relative z-10">
                {activeTab === 'pre'
                  ? 'A Base (Preparação da Tela)'
                  : 'O Ritual (Cicatrização e Reparo)'}
              </h3>

              <div className="flex flex-col gap-6 md:gap-8 relative z-10">
                {activeData.map((item, idx) => (
                  <div
                    key={`${activeTab}-${idx}`}
                    className="tab-content-anim opacity-0 flex gap-4 sm:gap-6 items-start"
                  >
                    <span className="font-mono text-[10px] tracking-[0.16em] font-medium text-[#55555E] tabular-nums mt-1.5 shrink-0 w-6">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <p className="font-serif text-base sm:text-lg md:text-xl leading-relaxed text-[#222226] font-light">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default PreparationAndAftercare;
