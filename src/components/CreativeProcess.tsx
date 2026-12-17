'use client';

import React, { useState, useRef } from 'react';
import { PROCESSO_CRIATIVO } from '@/config/data';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RoseMicroDots } from './RoseMicroDots';
import { SectionRoseAura } from './SectionRoseAura';

const CreativeProcess: React.FC = () => {
  const [activeProcess, setActiveProcess] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.killTweensOf('.anim-text');
      gsap.fromTo(
        '.anim-text',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', overwrite: 'auto' }
      );
    },
    { scope: contentRef, dependencies: [activeProcess] }
  );

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveProcess(index);
    }
  };

  return (
    <section
      id="processo"
      className="relative bg-[#F4F3F0] py-12 md:py-20 px-8 md:px-12 lg:px-16 border-t border-[#0B0B0C]/10"
    >
      <SectionRoseAura side="right" />
      <div className="relative z-10 max-w-screen-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8 md:mb-10">
          <RoseMicroDots />
          <h2 className="font-mono text-xs tracking-[0.16em] uppercase font-medium text-[#55555E] tabular-nums">
            02 — O Processo Criativo
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* LISTA DE ETAPAS */}
          <div className="flex-1 w-full flex flex-col">
            {PROCESSO_CRIATIVO.map((item, index) => {
              const isActive = activeProcess === index;
              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-controls={`process-detail-${item.id}`}
                  onMouseEnter={() => setActiveProcess(index)}
                  onClick={() => setActiveProcess(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  data-tracking={`processo-etapa-0${item.id}`}
                  className="relative cursor-pointer py-4 md:py-6 border-b border-[#0B0B0C]/10 transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0C]"
                >
                  {/* Active Indicator Line (2px Soft-Pink Gradient) */}
                  <div
                    className={`absolute left-[-1.5rem] top-4 bottom-4 w-[2px] rose-gradient-rail transition-all duration-500 ease-in-out ${isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}
                  ></div>

                  <div className="flex justify-between items-baseline">
                    <div className="pr-4">
                      <h3
                        className={`text-2xl sm:text-3xl md:text-4xl transition-all duration-500 ${
                          isActive
                            ? 'font-serif italic font-light text-[#0B0B0C] translate-x-2 md:translate-x-3'
                            : 'font-serif font-thin text-[#55555E]/65 group-hover:text-[#0B0B0C]'
                        }`}
                      >
                        {item.titulo}
                      </h3>
                      <p
                        className={`font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1 transition-all duration-300 ${
                          isActive
                            ? 'opacity-100 text-[#55555E] translate-x-2 md:translate-x-3'
                            : 'opacity-0'
                        }`}
                      >
                        {item.subtitulo}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        className={`font-mono text-xs font-medium tracking-[0.16em] tabular-nums transition-colors duration-300 ${isActive ? 'text-[#0B0B0C] opacity-100' : 'text-[#55555E] opacity-40'}`}
                      >
                        0{item.id}
                      </span>
                    </div>
                  </div>

                  {/* Resposta Inline no Mobile (Expande ao toque) */}
                  <div
                    id={`process-detail-${item.id}`}
                    className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
                      isActive
                        ? 'max-h-96 opacity-100 mt-4 pt-3 border-t border-[#0B0B0C]/10'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="font-sans text-sm leading-relaxed text-[#222226] font-light pl-2">
                      {item.descricao}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CONTEÚDO DIREITA (Exibido no Desktop com sticky) */}
          <div className="hidden lg:flex flex-1 w-full lg:sticky lg:top-1/3 h-auto min-h-[300px] items-center justify-start lg:pl-8 mt-6 lg:mt-0">
            <div className="relative w-full max-w-lg" ref={contentRef} aria-live="polite">
              <div
                className="absolute -top-12 -left-6 text-[10rem] md:text-[12rem] leading-none font-serif text-[#0B0B0C] opacity-[0.04] select-none pointer-events-none transition-all duration-700 font-thin italic"
                aria-hidden="true"
              >
                0{activeProcess + 1}
              </div>
              <div className="relative z-10 pl-4" key={activeProcess}>
                <h3 className="anim-text font-serif italic text-3xl md:text-4xl mb-4 text-[#0B0B0C] pb-3 inline-block font-light">
                  {PROCESSO_CRIATIVO[activeProcess].titulo}
                </h3>
                <div className="w-20 h-[2px] rose-gradient-line mb-5" aria-hidden="true" />
                <p className="anim-text font-sans text-base md:text-lg leading-loose tracking-wide text-[#222226] font-light whitespace-pre-line">
                  {PROCESSO_CRIATIVO[activeProcess].descricao}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreativeProcess;
