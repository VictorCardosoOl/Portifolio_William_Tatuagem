'use client';

import React, { useRef } from 'react';
import { TEXTOS_GERAIS } from '@/config/data';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { SectionRoseAura } from './SectionRoseAura';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const { sobre } = TEXTOS_GERAIS;
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Title Lines - Fast Mask Reveal
        gsap.from('.about-title-line', {
          yPercent: 100,
          rotate: 3,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.about-text-container',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });

        // 2. Body Text - Fade Up Snap
        gsap.from(['.about-body', '.about-cta'], {
          y: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-text-container',
            start: 'top 80%',
          },
        });

        // 3. Image Grid Stagger
        gsap.from('.about-image-card', {
          y: 100,
          opacity: 0,
          scale: 0.9,
          duration: 1,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.about-grid',
            start: 'top 90%',
          },
        });

        // 4. Parallax with Physical Weight
        gsap.utils.toArray<HTMLElement>('.about-image-card').forEach((card) => {
          const img = card.querySelector('img');
          if (img) {
            gsap.to(img, {
              yPercent: 20,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            });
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
            {/* Title Format */}
            <h2 className="font-sans font-black text-fluid-h1 leading-[0.9] text-[#0B0B0C] mb-8 tracking-tighter uppercase text-right">
              <span className="overflow-hidden block">
                <span className="about-title-line block origin-top-left">{sobre.titulo}</span>
              </span>
            </h2>

            {/* Description Format - Aligned Right */}
            <div className="about-body max-w-lg mt-8 mb-10 ml-auto space-y-8">
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#222226] whitespace-pre-line">
                {sobre.paragrafo1}
              </p>
              <p className="font-serif text-xl md:text-2xl leading-relaxed text-[#222226] whitespace-pre-line">
                {sobre.paragrafo2}
              </p>
            </div>

            {/* CTA Button */}
            <div className="about-cta flex justify-end">
              <a
                href="#processo"
                data-tracking="about-cta-processo"
                className="group inline-flex items-center gap-3 font-mono text-xs font-medium tracking-[0.16em] uppercase text-[#55555E] hover:text-[#0B0B0C] transition-colors"
              >
                Entenda o Processo
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section: Image Grid (1 foto no mobile, 3 fotos no desktop) */}
        <div className="about-grid grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 3xl:gap-8">
          {sobre.imagens.map((item, index) => (
            <div
              key={index}
              className={`about-image-card aspect-[3/4] overflow-hidden w-full relative will-change-transform rounded-lg border border-[#0B0B0C]/10 ${
                index > 0 ? 'hidden md:block' : 'block'
              }`}
            >
              {/* Image with Parallax Wrapper */}
              <div className="w-full h-[120%] -mt-[10%] relative">
                <img
                  src={item.url}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover will-change-transform"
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
