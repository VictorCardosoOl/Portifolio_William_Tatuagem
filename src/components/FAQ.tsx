'use client';

import React, { useState, useRef, useCallback } from 'react';
import { ITENS_FAQ } from '@/config/data';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SectionRoseAura } from './SectionRoseAura';
import { ArchiveLine } from './ui/ArchiveLine';
import { Reveal } from './ui/Reveal';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial GSAP real-height accordion (zero list re-renders on toggle via useRef):
 * - Measures real offsetHeight, opens in 0.5s power3.out, closes slightly faster in 0.45s power3.in
 * - Rotates circular '+' 45deg with contrast inversion, slides title translate-x-4, cascades badges
 */
const FAQ: React.FC = () => {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const openIndexRef = useRef<number | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const animateItem = useCallback((index: number, shouldOpen: boolean) => {
    const panel = panelRefs.current[index];
    const icon = iconRefs.current[index];
    const title = titleRefs.current[index];
    const btn = buttonRefs.current[index];
    if (!panel) return;

    btn?.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');

    const badges = panel.querySelectorAll('.faq-detail-badge');
    gsap.killTweensOf([panel, icon, title, badges]);

    if (shouldOpen) {
      panel.style.display = 'block';
      const inner = panel.firstElementChild as HTMLElement | null;
      const targetHeight = inner ? inner.offsetHeight : panel.scrollHeight;

      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        {
          height: targetHeight,
          opacity: 1,
          duration: 0.5,
          ease: 'power3.out',
          onComplete: () => {
            panel.style.height = 'auto';
          },
        }
      );

      if (icon) {
        gsap.to(icon, { rotate: 45, duration: 0.35, ease: 'power2.out' });
        icon.classList.add('bg-[#0B0B0C]', 'text-white', 'border-[#0B0B0C]');
        icon.classList.remove('bg-white/80', 'text-[#0B0B0C]', 'border-[#0B0B0C]/15');
      }

      if (title) {
        gsap.to(title, { x: 16, color: '#0B0B0C', duration: 0.5, ease: 'power3.out' });
      }

      if (badges.length) {
        gsap.fromTo(
          badges,
          { opacity: 0, y: 10, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            stagger: 0.04,
            delay: 0.2,
            ease: 'power3.out',
          }
        );
      }
    } else {
      const currentHeight = panel.offsetHeight;
      gsap.fromTo(
        panel,
        { height: currentHeight, opacity: 1 },
        {
          height: 0,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.in',
          onComplete: () => {
            panel.style.display = 'none';
          },
        }
      );

      if (icon) {
        gsap.to(icon, { rotate: 0, duration: 0.35, ease: 'power2.out' });
        icon.classList.remove('bg-[#0B0B0C]', 'text-white', 'border-[#0B0B0C]');
        icon.classList.add('bg-white/80', 'text-[#0B0B0C]', 'border-[#0B0B0C]/15');
      }

      if (title) {
        gsap.to(title, { x: 0, clearProps: 'color', duration: 0.45, ease: 'power2.out' });
      }
    }
  }, []);

  const toggleAccordion = useCallback(
    (index: number) => {
      const currentOpen = openIndexRef.current;
      if (currentOpen === index) {
        animateItem(index, false);
        openIndexRef.current = null;
      } else {
        if (currentOpen !== null) {
          animateItem(currentOpen, false);
        }
        animateItem(index, true);
        openIndexRef.current = index;
      }
    },
    [animateItem]
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.faq-item', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.faq-list-container',
            start: 'top 88%',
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
      id="faq"
      ref={containerRef}
      className="relative py-16 md:py-20 px-8 md:px-12 lg:px-16 bg-[#F4F3F0] border-t border-[#0B0B0C]/10 overflow-hidden"
    >
      <SectionRoseAura side="right" flipY={true} />
      <div className="relative z-10 max-w-screen-3xl mx-auto flex flex-col gap-10 lg:gap-16">
        <ArchiveLine index="05" label="Transparência & Protocolo" />

        {/* CENTERED HEADER */}
        <div className="text-center flex flex-col items-center faq-sticky-content">
          <Reveal variant="clip">
            <h2 className="font-serif text-fluid-h2 text-[#0B0B0C] leading-[0.88] mb-2 md:mb-6">
              Dúvidas <span className="text-[#55555E]/70 italic font-light">Frequentes</span>
            </h2>
          </Reveal>

          <p className="hidden md:block font-sans text-sm leading-relaxed text-[#55555E] max-w-md mb-4 font-light tracking-wide px-4">
            A transparência é fundamental para um processo criativo fluido. Aqui estão as respostas
            para as questões mais comuns.
          </p>
        </div>

        {/* TWO COLUMN REAL-HEIGHT GSAP ACCORDION LIST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-0 faq-list-container">
          {ITENS_FAQ.map((item, index) => (
            <div
              key={item.id}
              className={`faq-item border-b border-[#0B0B0C]/10 overflow-hidden ${
                index >= 6 && !showAllMobile ? 'hidden lg:block' : 'block'
              }`}
            >
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                id={`faq-btn-${item.id}`}
                type="button"
                onClick={() => toggleAccordion(index)}
                className="w-full py-6 md:py-9 flex items-center justify-between gap-4 md:gap-6 group text-left outline-none cursor-pointer"
                aria-expanded="false"
                aria-controls={`faq-panel-${item.id}`}
                data-tracking={`faq-abrir-${item.id}`}
              >
                <h3
                  ref={(el) => {
                    titleRefs.current[index] = el;
                  }}
                  className="font-serif text-xl sm:text-2xl md:text-3xl text-[#222226]/80 group-hover:text-[#0B0B0C] transition-colors duration-300"
                >
                  {item.pergunta}
                </h3>

                <span
                  ref={(el) => {
                    iconRefs.current[index] = el;
                  }}
                  className="shrink-0 w-10 h-10 rounded-full border border-[#0B0B0C]/15 bg-white/80 text-[#0B0B0C] group-hover:border-[#0B0B0C] flex items-center justify-center transition-colors duration-300"
                  aria-hidden="true"
                >
                  <Plus size={18} strokeWidth={1.4} />
                </span>
              </button>

              <div
                ref={(el) => {
                  panelRefs.current[index] = el;
                }}
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-btn-${item.id}`}
                style={{ display: 'none', height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-10 font-sans text-base leading-loose text-[#55555E] max-w-2xl pl-4 md:pl-8 font-light">
                  <p className="mb-6 whitespace-pre-line">{item.resposta}</p>

                  {item.detalhes && item.detalhes.length > 0 && (
                    <div className="pl-5 py-2 relative">
                      <div
                        className="absolute left-0 top-1 bottom-1 w-[2px] rose-gradient-rail"
                        aria-hidden="true"
                      />
                      <ul className="space-y-3">
                        {item.detalhes.map((detalhe, i) => (
                          <li
                            key={i}
                            className="faq-detail-badge flex items-center gap-3 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#0B0B0C]"
                          >
                            <span
                              className="w-1.5 h-1.5 bg-[#DF86A7] rounded-full shrink-0"
                              aria-hidden="true"
                            />
                            {detalhe}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Botão de Expansão Exclusivo para Mobile (< lg) */}
        {ITENS_FAQ.length > 6 && (
          <div className="lg:hidden flex justify-center mt-4">
            <button
              onClick={() => setShowAllMobile(!showAllMobile)}
              type="button"
              className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[44px] bg-white border border-[#0B0B0C]/15 rounded-full font-mono text-xs uppercase tracking-[0.14em] font-medium text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              {showAllMobile ? 'Ver Menos Dúvidas' : `Ver Mais Dúvidas (+${ITENS_FAQ.length - 6})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FAQ;
