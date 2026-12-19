'use client';

import React, { useState, useRef } from 'react';
import { PORTFOLIO_ITEMS } from '@/config/data';
import { PortfolioItem } from '@/config/types';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ProjectDetail } from './ProjectDetail';
import { ProgressiveImage } from './ProgressiveImage';
import { SectionRoseAura } from './SectionRoseAura';
import { ArchiveLine } from './ui/ArchiveLine';
import { Reveal } from './ui/Reveal';
import { Tilt } from './ui/Tilt';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioItemProps {
  item: PortfolioItem;
  onClick: (item: PortfolioItem) => void;
  isLarge?: boolean;
}

const PortfolioItemComponent: React.FC<PortfolioItemProps> = ({ item, onClick, isLarge }) => {
  return (
    <article className="w-full">
      <button
        className="portfolio-item-anim group relative mb-8 w-full block text-left outline-none cursor-pointer"
        onClick={() => onClick(item)}
        type="button"
        aria-label={`Ver detalhes do projeto ${item.title} no ${item.placement.toLowerCase()}`}
        data-tracking={`portfolio-item-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <div
          className={`relative overflow-hidden w-full bg-[#EAE8E2] rounded-lg border border-[#0B0B0C]/10 group-hover:border-[#0B0B0C]/25 transition-all duration-700 ${isLarge ? 'aspect-[16/9]' : 'aspect-[4/5] md:aspect-[3/4]'}`}
        >
          {/* Controlled slow zoom (1.05 in 0.7s) */}
          <ProgressiveImage
            src={item.image}
            sizes={
              isLarge
                ? '(max-width: 1024px) 100vw, 80vw'
                : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            }
            alt={`Tatuagem ${item.title} no ${item.placement} feita por William Siqueira em SP`}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105 will-change-transform"
          />

          {/* Staggered Hover Reveal: Dark editorial veil */}
          <div className="absolute inset-0 bg-[#0B0B0C]/0 group-hover:bg-[#0B0B0C]/35 transition-colors duration-500 pointer-events-none" />

          {/* Top placement badge fades in (duration-300) */}
          <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0B0B0C]/10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0B0B0C] font-medium tabular-nums">
              {String(item.id).padStart(2, '0')} · {item.placement}
            </span>
          </div>

          {/* Center pill CTA rises from translate-y-4 -> 0 (duration-500) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-white/95 border border-[#0B0B0C]/15 px-5 py-2.5 rounded-full inline-flex items-center gap-2">
              <span className="text-[#0B0B0C] font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
                Ver Projeto
              </span>
              <ArrowUpRight
                size={14}
                className="text-[#0B0B0C] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Staggered caption motion */}
        <div className="mt-5 flex flex-col items-start gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#55555E] font-medium tabular-nums group-hover:text-[#0B0B0C] transition-colors duration-300 delay-75">
            {String(item.id).padStart(2, '0')} · {item.placement}
          </span>
          <h3 className="font-serif font-light italic text-3xl md:text-4xl text-[#0B0B0C] group-hover:translate-x-2 transition-transform duration-500 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)]">
            {item.title}
          </h3>
        </div>
      </button>
    </article>
  );
};

const Portfolio: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.batch('.portfolio-item-anim', {
          onEnter: (batch) => {
            gsap.fromTo(
              batch,
              { opacity: 0, y: 60, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                stagger: 0.1,
                duration: 0.95,
                ease: 'power3.out',
                overwrite: true,
                clearProps: 'transform,opacity',
              }
            );
          },
          start: 'top 92%',
          once: true,
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="work"
      ref={containerRef}
      className="w-full bg-[#F4F3F0] pt-16 md:pt-20 pb-12 md:pb-16 px-8 md:px-12 lg:px-16 relative overflow-x-clip"
    >
      {/* Alternating Organic Soft-Pink Auras across the tall Portfolio canvas */}
      <SectionRoseAura side="left" positionClassName="inset-x-0 top-[2%] h-[40%]" />
      <SectionRoseAura side="right" flipY={true} positionClassName="inset-x-0 bottom-[3%] h-[40%]" />

      {/* Scroll-driven ArchiveLine + Editorial Title */}
      <div className="relative z-10 max-w-screen-3xl mx-auto mb-20">
        <ArchiveLine index="01" label="Galeria da Pele" className="mb-8" />
        <div className="border-b border-[#0B0B0C]/10 pb-6 flex flex-col md:flex-row justify-between items-end">
          <Reveal variant="clip">
            <h2 className="font-serif font-light text-fluid-h2 text-[#0B0B0C] uppercase leading-[0.85]">
              Selected <br />
              <span className="italic font-extralight text-[#55555E]">Works</span>
            </h2>
          </Reveal>
          <p className="mt-6 md:mt-0 font-mono text-[11px] tracking-[0.16em] uppercase text-right font-medium text-[#55555E] tabular-nums">
            {PORTFOLIO_ITEMS.length} Séries Autorais
          </p>
        </div>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="relative z-10 max-w-screen-3xl mx-auto flex flex-col gap-24 md:gap-36">
        {/* ROW 1: Wide Banner Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 lg:col-start-1">
            <PortfolioItemComponent
              item={PORTFOLIO_ITEMS[0]}
              onClick={setSelectedItem}
              isLarge={true}
            />
          </div>
          <div className="lg:col-span-3 lg:col-start-10 hidden lg:block">
            <Tilt maxTilt={6}>
              <div className="bg-white border border-[#0B0B0C]/10 rounded-lg overflow-hidden">
                <div className="h-[2px] w-full rose-gradient-line" aria-hidden="true" />
                <div className="px-7 py-9">
                  <p className="font-serif italic text-lg leading-relaxed text-[#55555E]">
                    &ldquo;Traduzindo ideias para o papel, do papel para a pele&rdquo;
                  </p>
                </div>
              </div>
            </Tilt>
          </div>
        </div>

        {/* ROW 2: Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5 lg:col-start-2 lg:mt-12">
            <PortfolioItemComponent item={PORTFOLIO_ITEMS[1]} onClick={setSelectedItem} />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <PortfolioItemComponent item={PORTFOLIO_ITEMS[2]} onClick={setSelectedItem} />
          </div>
        </div>

        {/* ROW 3: Full Screen Centerpiece */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-10 lg:col-start-2">
            <PortfolioItemComponent
              item={PORTFOLIO_ITEMS[3]}
              onClick={setSelectedItem}
              isLarge={true}
            />
          </div>
        </div>

        {/* ROW 4: Dynamic Alternate Offset */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5 lg:col-start-4 lg:mt-12">
            <PortfolioItemComponent item={PORTFOLIO_ITEMS[4]} onClick={setSelectedItem} />
          </div>
        </div>
      </div>

      {selectedItem && <ProjectDetail item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </section>
  );
};

export default Portfolio;
