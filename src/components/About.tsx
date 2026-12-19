'use client';

import React, { useRef } from 'react';
import { TEXTOS_GERAIS } from '@/config/data';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SectionRoseAura } from './SectionRoseAura';
import { FlipLink } from './ui/FlipLink';
import { usePageTransition } from './PageTransition';

gsap.registerPlugin(ScrollTrigger);

const PARALLAX_CONFIGS = [
  { fromY: -8, toY: 8, scrub: 1.2 },
  { fromY: -12, toY: 12, scrub: 1.5 },
  { fromY: -6, toY: 14, scrub: 0.9 },
] as const;

const About: React.FC = () => {
  const { sobre } = TEXTOS_GERAIS;
  const containerRef = useRef<HTMLElement>(null);
  const { navigateToSection } = usePageTransition();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Title Mask Reveal
        gsap.from('.about-title-line', {
          yPercent: 105,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-text-container',
            start: 'top 88%',
            once: true,
          },
        });

        // 2. Body Text Reveal
        gsap.from(['.about-body', '.about-cta'], {
          y: 40,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-text-container',
            start: 'top 82%',
            once: true,
          },
        });

        // 3. Image Grid Stagger
        gsap.from('.about-image-card', {
          y: 65,
          opacity: 0,
          scale: 0.96,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-grid',
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 4. Multi-Layer Desktop Parallax (min-width: 768px for 60fps mobile)
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.about-image-card').forEach((card, index) => {
          const img = card.querySelector('img');
          const cfg = PARALLAX_CONFIGS[index % PARALLAX_CONFIGS.length];
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: cfg.fromY },
              {
                yPercent: cfg.toY,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: cfg.scrub,
                },
              }
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#F4F3F0] py-16 md:py-24 px-8 md:px-12 lg:px-16 w-full overflow-hidden"
    >
      <SectionRoseAura side="left" />
      <div className="relative z-10 max-w-screen-3xl mx-auto">
        {/* Top Section: Text Content - Aligned to RIGHT */}
        <div className="about-text-container flex flex-col items-end text-right mb-16 md:mb-24">
          <div className="max-w-4xl 3xl:max-w-5xl">
            <h2 className="font-sans font-black text-fluid-h1 leading-[0.9] text-[#0B0B0C] mb-8 tracking-tighter uppercase text-right">
              <span className="overflow-hidden block">
                <span className="about-title-line block origin-top-left">{sobre.titulo}</span>
              </span>
            </h2>

            <div className="about-body max-w-lg mt-8 mb-10 ml-auto space-y-8">
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#222226] whitespace-pre-line">
                {sobre.paragrafo1}
              </p>
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#222226] whitespace-pre-line">
                {sobre.paragrafo2}
              </p>
            </div>

            <div className="about-cta flex justify-end">
              <div className="group inline-flex items-center gap-3 text-[#55555E] hover:text-[#0B0B0C] transition-colors">
                <FlipLink
                  href="#processo"
                  dataTracking="about-cta-processo"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection('#processo');
                  }}
                  className="font-mono text-xs font-medium tracking-[0.16em] uppercase"
                >
                  Entenda o Processo
                </FlipLink>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Multi-Layer Parallax Image Grid */}
        <div className="about-grid grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 3xl:gap-8">
          {sobre.imagens.map((item, index) => (
            <div
              key={index}
              className={`about-image-card aspect-[3/4] overflow-hidden w-full relative rounded-lg border border-[#0B0B0C]/10 group ${
                index > 0 ? 'hidden md:block' : 'block'
              }`}
            >
              {/* Oversized image container (h-[124%]) for smooth multi-layer scrub parallax */}
              <div className="w-full h-[124%] -mt-[12%] relative">
                <img
                  src={item.url}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
