'use client';

import React, { useState, useRef } from 'react';
import { ITENS_FAQ } from '@/config/data';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FAQItem as FAQItemType } from '@/config/types';
import { RoseMicroDots } from './RoseMicroDots';
import { SectionRoseAura } from './SectionRoseAura';

gsap.registerPlugin(ScrollTrigger);

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
          },
        });

        tl.from('.faq-sticky-content', {
          y: 80,
          opacity: 0,
          duration: 1.4,
          ease: 'power4.out',
        });

        tl.from(
          '.faq-item',
          {
            y: 40,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
          },
          '-=1.0'
        );
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      id="faq"
      ref={containerRef}
      className="relative py-16 md:py-20 px-8 md:px-12 lg:px-16 bg-[#F4F3F0] border-t border-[#0B0B0C]/10 overflow-hidden"
    >
      <SectionRoseAura side="right" flipY={true} />
      <div className="relative z-10 max-w-screen-3xl mx-auto flex flex-col gap-10 lg:gap-16">
        {/* CENTERED HEADER */}
        <div className="text-center flex flex-col items-center faq-sticky-content will-change-transform">
          <div className="mb-4">
            <RoseMicroDots />
          </div>
          <h2 className="font-serif text-fluid-h2 text-[#0B0B0C] leading-[0.85] mb-2 md:mb-8">
            Dúvidas <span className="text-[#55555E]/70 italic font-light">Frequentes</span>
          </h2>

          <p className="hidden md:block font-sans text-sm leading-relaxed text-[#55555E] max-w-md mb-4 font-light tracking-wide px-4">
            A transparência é fundamental para um processo criativo fluido. Aqui estão as respostas
            para as questões mais comuns.
          </p>
        </div>

        {/* TWO COLUMN ACCORDION LIST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-0 faq-list-container">
          {ITENS_FAQ.map((item, index) => (
            <div
              key={item.id}
              className={index >= 6 && !showAllMobile ? 'hidden lg:block' : 'block'}
            >
              <FaqAccordionItem
                item={item}
                index={index}
                isOpen={openIndex === index}
                toggleAccordion={toggleAccordion}
              />
            </div>
          ))}
        </div>

        {/* Botão de Expansão Exclusivo para Mobile (< lg) */}
        {ITENS_FAQ.length > 6 && (
          <div className="lg:hidden flex justify-center mt-4">
            <button
              onClick={() => setShowAllMobile(!showAllMobile)}
              type="button"
              className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[44px] bg-white border border-[#0B0B0C]/15 rounded-full font-mono text-xs uppercase tracking-[0.14em] font-medium text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white transition-all cursor-pointer"
            >
              {showAllMobile ? 'Ver Menos Dúvidas' : `Ver Mais Dúvidas (+${ITENS_FAQ.length - 6})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

interface FaqAccordionItemProps {
  item: FAQItemType;
  index: number;
  isOpen: boolean;
  toggleAccordion: (idx: number) => void;
}

const FaqAccordionItem: React.FC<FaqAccordionItemProps> = ({
  item,
  index,
  isOpen,
  toggleAccordion,
}) => {
  return (
    <div className="faq-item border-b border-[#0B0B0C]/10 overflow-hidden">
      <button
        id={`faq-btn-${item.id}`}
        type="button"
        onClick={() => toggleAccordion(index)}
        className="w-full py-6 md:py-10 flex items-start justify-between gap-4 md:gap-6 group text-left outline-none cursor-pointer"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${item.id}`}
        data-tracking={`faq-abrir-${item.id}`}
      >
        <h3
          className={`font-serif text-xl sm:text-2xl md:text-3xl transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] transform ${
            isOpen
              ? 'text-[#0B0B0C] translate-x-2 md:translate-x-4'
              : 'text-[#222226]/75 group-hover:text-[#0B0B0C] group-hover:translate-x-2'
          }`}
        >
          {item.pergunta}
        </h3>

        <span
          className={`mt-1 shrink-0 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] text-[#0B0B0C] ${
            isOpen ? 'rotate-45 scale-110 text-[#DF86A7]' : 'rotate-0 scale-100 group-hover:rotate-90'
          }`}
          aria-hidden="true"
        >
          <Plus size={24} className="md:w-7 md:h-7" strokeWidth={0.9} />
        </span>
      </button>

      <div
        id={`faq-panel-${item.id}`}
        role="region"
        aria-labelledby={`faq-btn-${item.id}`}
        className={`grid transition-[grid-template-rows] duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
          isOpen ? 'grid-rows-[1fr] mb-12' : 'grid-rows-[0fr] mb-0'
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`font-sans text-base leading-loose text-[#55555E] max-w-2xl pl-4 md:pl-8 font-light transition-all duration-700 delay-100 ${
              isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            <div>
              <p className="mb-8 whitespace-pre-line">{item.resposta}</p>

              {item.detalhes && item.detalhes.length > 0 && (
                <div className="pl-5 py-2 relative">
                  <div className="absolute left-0 top-1 bottom-1 w-[2px] rose-gradient-rail" aria-hidden="true" />
                  <ul className="space-y-3">
                    {item.detalhes.map((detalhe, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#0B0B0C] transition-all duration-500 ease-out"
                        style={{
                          transitionDelay: isOpen ? `${200 + i * 100}ms` : '0ms',
                          opacity: isOpen ? 1 : 0,
                          transform: isOpen ? 'translateX(0)' : 'translateX(-10px)',
                        }}
                      >
                        <span
                          className="w-1.5 h-1.5 bg-[#DF86A7] rounded-full shrink-0"
                          aria-hidden="true"
                        ></span>
                        {detalhe}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FAQ;
