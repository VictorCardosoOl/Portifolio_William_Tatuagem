'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { getWhatsAppUrl } from '@/config/data';
import { PortfolioItem } from '@/config/types';
import { X, ArrowRight, ArrowDown } from 'lucide-react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScroll } from '@/context/ScrollContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Lightbox } from './Lightbox';
import { ProgressiveImage } from './ProgressiveImage';
import { useGalleryNavigation } from '@/hooks/useGalleryNavigation';

interface ProjectDetailProps {
  item: PortfolioItem;
  onClose: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ item, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const { stopScroll, startScroll } = useScroll();

  useFocusTrap(containerRef, true);

  // Entrada fluida com aceleração de hardware (sem engasgos de GPU / blur)
  useGSAP(
    () => {
      document.body.style.overflow = 'hidden';
      stopScroll();

      if (containerRef.current) {
        containerRef.current.style.willChange = 'clip-path, transform';
      }

      const tl = gsap.timeline();

      tl.fromTo(
        containerRef.current,
        {
          clipPath: 'inset(100% 0% 0% 0%)',
          transform: 'translate3d(0, 0, 0)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.85,
          ease: 'power3.out',
          onComplete: () => {
            if (containerRef.current) {
              containerRef.current.style.clipPath = '';
              containerRef.current.style.willChange = 'auto';
            }
          },
        }
      );

      tl.fromTo(
        '.modal-text-anim',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.05, ease: 'power2.out' },
        '-=0.6'
      );

      tl.fromTo(
        '.modal-gallery-card',
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      );

      return () => {
        document.body.style.overflow = '';
        startScroll();
      };
    },
    { scope: containerRef }
  );

  useEffect(() => {
    if (!containerRef.current) return;

    let modalLenis: Lenis | null = null;
    let rafId: number;

    const timer = setTimeout(() => {
      if (!containerRef.current) return;
      modalLenis = new Lenis({
        wrapper: containerRef.current,
        content: containerRef.current.firstElementChild as HTMLElement,
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.8,
      });

      function raf(time: number) {
        modalLenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);
    }, 120);

    return () => {
      clearTimeout(timer);
      modalLenis?.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClose = useCallback(() => {
    if (!containerRef.current) {
      onClose();
      return;
    }

    const tl = gsap.timeline({
      onComplete: onClose,
    });

    tl.to(['.modal-text-anim', '.modal-gallery-card'], {
      opacity: 0,
      y: 15,
      duration: 0.35,
      stagger: 0.03,
      ease: 'power2.in',
    });

    tl.to(
      containerRef.current,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.55,
        ease: 'power3.inOut',
      },
      '-=0.15'
    );
  }, [onClose]);

  const { handleNextImage, handlePrevImage } = useGalleryNavigation({
    activeImage,
    setActiveImage,
    gallery: item.gallery || [item.image],
    onClose: handleClose,
  });

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#F4F3F0] w-full h-full overflow-y-auto overflow-x-hidden overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      tabIndex={-1}
    >
      <div className="flex flex-col lg:flex-row w-full min-h-full relative">
        {/* LEFT PANEL: TEXT & INFO */}
        <div className="lg:w-[35%] w-full lg:fixed lg:left-0 lg:top-0 lg:h-full bg-white text-[#0B0B0C] flex flex-col justify-between p-8 md:p-12 border-r border-[#0B0B0C]/10 z-20 shrink-0">
          <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line" aria-hidden="true" />
          <div className="modal-text-anim flex justify-between items-start mb-12 lg:mb-0">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase font-medium text-[#55555E] tabular-nums mb-2">
                Exhibition 0{item.id}
              </p>
              <h2
                id="project-title"
                className="font-serif italic text-5xl md:text-6xl font-light leading-none"
              >
                {item.title}
              </h2>
            </div>
            <button
              onClick={handleClose}
              type="button"
              className="group flex items-center gap-2 text-xs uppercase tracking-widest font-bold hover:text-[#55555E] hover:bg-[#0B0B0C]/5 transition-colors px-4 py-2 rounded-full min-h-[44px] cursor-pointer"
              aria-label="Fechar detalhes do projeto"
            >
              Fechar{' '}
              <X
                size={20}
                className="group-hover:rotate-90 transition-transform duration-500"
                strokeWidth={1.25}
              />
            </button>
          </div>

          <div
            className="lg:hidden modal-text-anim mb-8 text-[#55555E] animate-pulse"
            aria-hidden="true"
          >
            <ArrowDown size={24} />
          </div>

          <div className="hidden lg:block space-y-12">
            <div className="space-y-6 modal-text-anim">
              <div className="w-16 h-[2px] rose-gradient-line mb-6"></div>
              {item.quote && (
                <p className="font-serif text-2xl italic leading-relaxed text-[#222226]">
                  {item.quote}
                </p>
              )}
              {item.description && (
                <p className="font-sans text-xs leading-loose tracking-wide text-[#55555E] max-w-sm">
                  {item.description}
                </p>
              )}
            </div>
          </div>

          <div className="pt-12 lg:pt-0 modal-text-anim">
            <a
              href={getWhatsAppUrl(
                `Olá, William! Vi o projeto "${item.title}" (${item.placement}) no portfólio e gostaria de solicitar um agendamento.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              data-tracking={`modal-cta-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="w-full bg-[#0B0B0C] text-white py-4 px-7 rounded-full flex justify-between items-center group hover:bg-[#222226] hover:-translate-y-px active:scale-[0.98] transition-all"
            >
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
                Solicitar Agendamento
              </span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-2 transition-transform"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* RIGHT PANEL: VISUALS */}
        <div className="lg:w-[65%] lg:ml-[35%] w-full bg-[#F4F3F0] pb-24 lg:pb-0">
          {item.gallery && item.gallery.length > 0 ? (
            <div className="p-8 md:p-12 columns-1 sm:columns-2 gap-8 space-y-8 mt-20 lg:mt-0">
              {item.gallery.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  className="modal-gallery-card w-full relative overflow-hidden cursor-zoom-in group outline-none block text-left break-inside-avoid rounded-lg border border-[#0B0B0C]/10 bg-white will-change-transform"
                  onClick={() => setActiveImage(imgUrl)}
                  type="button"
                  aria-label={`Expandir foto ${idx + 1} da galeria ${item.title}`}
                >
                  <ProgressiveImage
                    src={imgUrl}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    alt={`${item.title} gallery image ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                    imgClassName="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0B0B0C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                    <div className="bg-white/95 border border-[#0B0B0C]/15 px-5 py-2.5 rounded-full transform scale-95 group-hover:scale-100 transition-transform duration-500">
                      <span className="text-[#0B0B0C] font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
                        Ampliar
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <>
              {/* Main Hero Image */}
              <button
                className="modal-gallery-card w-full h-screen relative overflow-hidden cursor-zoom-in group outline-none block text-left will-change-transform"
                onClick={() => setActiveImage(item.image)}
                type="button"
                aria-label="Expandir foto principal"
              >
                <ProgressiveImage
                  src={item.image}
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  alt={`${item.title} main view`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover origin-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                    <span className="text-white text-xs uppercase tracking-widest font-bold">
                      Ampliar
                    </span>
                  </div>
                </div>
              </button>

              {/* Detail Box */}
              <div className="w-full min-h-[80vh] bg-paper-light dark:bg-black p-12 md:p-24 flex items-center justify-center">
                <button
                  className="modal-gallery-card w-full aspect-[4/5] relative overflow-hidden shadow-2xl cursor-zoom-in group outline-none text-left will-change-transform"
                  onClick={() => setActiveImage(item.image)}
                  type="button"
                  aria-label="Expandir foto de detalhe"
                >
                  <ProgressiveImage
                    src={item.image}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                    decoding="async"
                    alt={`${item.title} detail view`}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover scale-150 origin-top-left grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                      <span className="text-white text-xs uppercase tracking-widest font-bold">
                        Ampliar
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Texture/Artistic View - Full Height */}
              <button
                className="modal-gallery-card w-full h-screen relative overflow-hidden grayscale cursor-zoom-in group outline-none block text-left will-change-transform"
                onClick={() => setActiveImage(item.image)}
                type="button"
                aria-label="Expandir foto artística"
              >
                <ProgressiveImage
                  src={item.image}
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  loading="lazy"
                  decoding="async"
                  alt={`${item.title} texture view`}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover scale-125 hover:scale-110 transition-transform duration-[3s]"
                />
                <div className="absolute bottom-12 left-12 bg-white/10 backdrop-blur-md p-4 border border-white/20 z-10">
                  <p className="font-mono text-xs text-white uppercase tracking-widest">
                    Fig 03. , Texture Analysis
                  </p>
                </div>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full transform scale-90 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                    <span className="text-white text-xs uppercase tracking-widest font-bold">
                      Ampliar
                    </span>
                  </div>
                </div>
              </button>
            </>
          )}
        </div>
      </div>

      {activeImage && (
        <Lightbox
          imageSrc={activeImage}
          onClose={() => setActiveImage(null)}
          onNext={item.gallery && item.gallery.length > 1 ? handleNextImage : undefined}
          onPrev={item.gallery && item.gallery.length > 1 ? handlePrevImage : undefined}
        />
      )}
    </div>
  );
};
export default ProjectDetail;
