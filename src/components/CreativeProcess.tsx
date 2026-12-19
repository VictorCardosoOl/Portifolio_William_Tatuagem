'use client';

import React, { useState, useRef } from 'react';
import { PROCESSO_CRIATIVO } from '@/config/data';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SectionRoseAura } from './SectionRoseAura';
import { ArchiveLine } from './ui/ArchiveLine';

const CreativeProcess: React.FC = () => {
  const [activeProcess, setActiveProcess] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.killTweensOf('.anim-text');
      gsap.fromTo(
        '.anim-text',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out', overwrite: 'auto' }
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
        <ArchiveLine index="02" label="O Processo Criativo" className="mb-10 md:mb-12" />
        <h2 className="sr-only">02 — O Processo Criativo</h2>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* LISTA DE ETAPAS (Linhas Editoriais Interativas) */}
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
                  className="relative cursor-pointer py-5 md:py-7 px-3 -mx-3 rounded-lg border-b border-[#0B0B0C]/10 hover:bg-white/45 transition-all duration-500 group outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0C]"
                >
                  {/* Active Indicator Line (2px Soft-Pink Gradient) */}
                  <div
                    className={`absolute left-0 top-4 bottom-4 w-[2px] rose-gradient-rail transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}
                  />

                  <div className="flex justify-between items-center gap-4 pl-2">
                    <div className="pr-4">
                      <h3
                        className={`text-2xl sm:text-3xl md:text-4xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'font-serif italic font-light text-[#0B0B0C] translate-x-2 md:translate-x-3'
                            : 'font-serif font-thin text-[#55555E]/70 group-hover:italic group-hover:text-[#0B0B0C] group-hover:translate-x-2'
                        }`}
                      >
                        {item.titulo}
                      </h3>
                      <p
                        className={`font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase mt-1.5 transition-all duration-500 ${
                          isActive
                            ? 'opacity-100 text-[#55555E] translate-x-2 md:translate-x-3'
                            : 'opacity-0 group-hover:opacity-75'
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
                      <span
                        aria-hidden="true"
                        className={`hidden sm:inline-flex w-9 h-9 rounded-full border items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-[#0B0B0C] text-white border-[#0B0B0C]'
                            : 'bg-white/70 text-[#0B0B0C] border-[#0B0B0C]/15 group-hover:bg-[#0B0B0C] group-hover:text-white'
                        }`}
                      >
                        <ArrowRight
                          size={14}
                          className="group-hover:translate-x-0.5 transition-transform duration-300"
                        />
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
