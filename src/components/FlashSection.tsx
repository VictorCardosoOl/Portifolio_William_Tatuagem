'use client';

import React, { useRef } from 'react';
import { Zap, Crown, CheckCircle2, Calendar, ArrowRight } from 'lucide-react';
import { TEXTOS_GERAIS, getWhatsAppUrl } from '@/config/data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SectionRoseAura } from './SectionRoseAura';
import { ArchiveLine } from './ui/ArchiveLine';
import { Reveal } from './ui/Reveal';
import { Tilt } from './ui/Tilt';
import { Magnetic } from './ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const FlashSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  const flashFeatures = ['Desenhos exclusivos', 'Valores promocionais', 'Ordem de chegada'];
  const fullDayFeatures = ['Diária fechada (6h - 8h)', 'Projetos autorais', 'Privacidade total'];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.flash-card', {
          y: 50,
          opacity: 0,
          scale: 0.98,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.flash-grid',
            start: 'top 85%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="flash"
      ref={containerRef}
      className="relative bg-[#F4F3F0] py-16 md:py-24 px-8 md:px-12 lg:px-16 border-y border-[#0B0B0C]/10 overflow-hidden"
    >
      <SectionRoseAura side="right" flipY={true} />
      <div className="relative z-10 max-w-screen-3xl mx-auto">
        <ArchiveLine index="04" label="Eventos & Agenda" className="mb-8" />

        <div className="flash-header flex flex-col md:flex-row justify-between items-end mb-12 border-b border-[#0B0B0C]/10 pb-6">
          <Reveal variant="clip">
            <h2 className="font-serif font-light text-fluid-h2 text-[#0B0B0C] uppercase leading-[0.85] whitespace-pre-line">
              {TEXTOS_GERAIS.tituloFlash}
            </h2>
          </Reveal>

          <div className="mt-8 md:mt-0">
            <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#55555E] text-right font-medium">
              Próxima Abertura: {TEXTOS_GERAIS.dataProximoEvento}
            </p>
          </div>
        </div>

        <div className="flash-grid grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CARD 1: FLASH DAY */}
          <Tilt maxTilt={5} className="flash-card">
            <div className="relative bg-[#F4F3F0] text-white p-8 md:p-12 flex flex-col justify-between min-h-[450px] md:min-h-[550px] overflow-hidden group rounded-lg border border-[#0B0B0C]/10 h-full">
              <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line z-30" aria-hidden="true" />
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[#0B0B0C]/55 group-hover:bg-[#0B0B0C]/45 transition-colors duration-500 z-10" />
                <img
                  src="/Neotradicional/neotradicional-02.webp"
                  alt="Arte autoral Neotradicional para Flash Day"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                />
              </div>

              <div
                className="absolute top-0 right-0 p-8 opacity-[0.1] pointer-events-none z-20 text-white"
                aria-hidden="true"
              >
                <Zap size={250} strokeWidth={0.2} />
              </div>

              <div className="relative z-20">
                <div className="inline-flex items-center gap-3 bg-white text-[#0B0B0C] px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.22em] uppercase font-bold mb-8">
                  <Zap size={10} fill="currentColor" aria-hidden="true" />
                  Flash Day
                </div>

                <h3 className="font-serif font-light text-fluid-h3 leading-[0.9] text-white mb-4 drop-shadow-lg">
                  Sessões Rápidas <br />
                  <span className="italic font-thin text-gray-200">Catálogo Pronto</span>
                </h3>

                <p className="font-sans text-sm text-gray-100 leading-relaxed tracking-wide max-w-sm mb-8 font-light drop-shadow-md">
                  O estúdio abre as portas para o público. Desenhos autorais pré-definidos, valores
                  especiais e atendimento por ordem de chegada.
                </p>

                <ul className="space-y-3 mb-8">
                  {flashFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 font-sans text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-gray-200 drop-shadow-md"
                    >
                      <CheckCircle2 size={14} className="text-white" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/20 pt-6">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300 mb-1 drop-shadow-md">
                    <Calendar size={12} aria-hidden="true" />
                    Status:
                  </div>
                  <div className="font-serif italic text-2xl text-white drop-shadow-lg">
                    Agenda Aberta
                  </div>
                </div>

                <Magnetic strength={0.25} className="w-full md:w-auto">
                  <a
                    href={getWhatsAppUrl(
                      'Olá, William! Gostaria de consultar os desenhos e informações para o Flash Day.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tracking="flash-cta-designs"
                    className="bg-white text-[#0B0B0C] px-6 py-3 min-h-[44px] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#F9DCE6] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-3 group/btn w-full md:w-auto justify-center whitespace-nowrap"
                  >
                    Ver Designs
                    <ArrowRight
                      size={14}
                      className="group-hover/btn:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>
          </Tilt>

          {/* CARD 2: FULL DAY */}
          <Tilt maxTilt={5} className="flash-card">
            <div className="relative bg-[#1A1A1A] text-white p-8 md:p-12 flex flex-col justify-between min-h-[450px] md:min-h-[550px] overflow-hidden group rounded-lg border border-[#0B0B0C]/10 h-full">
              <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line z-30" aria-hidden="true" />
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[#0B0B0C]/72 group-hover:bg-[#0B0B0C]/62 transition-colors duration-500 z-10" />
                <img
                  src="/black-work/black-work-02.webp"
                  alt="Projeto de fechamento autoral Full Day"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 transition-transform duration-700 ease-out will-change-transform"
                />
              </div>

              <div className="relative z-20">
                <div className="inline-flex items-center gap-3 bg-white text-[#0B0B0C] px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.22em] uppercase font-bold mb-8">
                  <Crown size={10} fill="currentColor" aria-hidden="true" />
                  Experiência VIP
                </div>

                <h3 className="font-serif font-light text-4xl md:text-5xl leading-[0.9] text-white mb-4">
                  Full Day <br />
                  <span className="italic font-thin text-gray-400">&amp; Imersão Total</span>
                </h3>

                <p className="font-sans text-sm text-gray-300 leading-relaxed tracking-wide max-w-sm mb-8 font-light">
                  Dedicação integral do artista por um dia inteiro. Foco absoluto no seu projeto, sem
                  pressa. Ideal para fechamentos de braço ou costas.
                </p>

                <ul className="space-y-3 mb-8">
                  {fullDayFeatures.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 font-sans text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-gray-400"
                    >
                      <CheckCircle2 size={14} className="text-white" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-20 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/10 pt-6">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
                    <Calendar size={12} aria-hidden="true" />
                    Disponibilidade:
                  </div>
                  <div className="font-serif italic text-2xl text-white">Sob Consulta</div>
                </div>

                <Magnetic strength={0.25} className="w-full md:w-auto">
                  <a
                    href={getWhatsAppUrl(
                      'Olá, William! Gostaria de solicitar um orçamento para uma experiência Full Day (imersão/fechamento).'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tracking="flash-cta-fullday"
                    className="bg-transparent border border-white/80 text-white px-6 py-3 min-h-[44px] rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-[#0B0B0C] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 flex items-center gap-3 group/btn w-full md:w-auto justify-center whitespace-nowrap"
                  >
                    Solicitar Orçamento
                    <ArrowRight
                      size={14}
                      className="group-hover/btn:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                </Magnetic>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default FlashSection;
