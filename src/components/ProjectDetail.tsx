'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { getWhatsAppUrl } from '@/config/data';
import { PortfolioItem } from '@/config/types';
import { X, ArrowRight, ArrowDown } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import { useScroll } from '@/context/ScrollContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Lightbox } from './Lightbox';
import { ProgressiveImage } from './ProgressiveImage';
import { SectionRoseAura } from './SectionRoseAura';
import { RoseMicroDots } from './RoseMicroDots';
import { Magnetic } from './ui/Magnetic';
import { useGalleryNavigation } from '@/hooks/useGalleryNavigation';
import { computeForwardedScrollTop, shouldForwardLeftPanelWheel } from '@/utils/galleryScroll';
import { LENIS_MODAL_CONFIG, lenisExponentialEasing } from '@/utils/motionTokens';

interface ProjectDetailProps {
  item: PortfolioItem;
  onClose: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ item, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);
  const modalLenisRef = useRef<Lenis | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const { stopScroll, startScroll } = useScroll();

  useFocusTrap(containerRef, true);

  // Lock background page scroll (both html & body + Lenis) while gallery is open
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    stopScroll();

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      startScroll();
    };
  }, [stopScroll, startScroll]);

  // Isolated Lenis smooth scroll on the right gallery image stream (initialized 300ms after entrance)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const timer = window.setTimeout(() => {
      const isDesktop = window.innerWidth >= 1024;
      const wrapper = isDesktop ? rightScrollRef.current : containerRef.current;
      const content = isDesktop
        ? rightContentRef.current
        : (containerRef.current?.firstElementChild as HTMLElement | null);

      if (!wrapper || !content) return;

      const instance = new Lenis({
        wrapper,
        content,
        ...LENIS_MODAL_CONFIG,
        easing: lenisExponentialEasing,
      });

      modalLenisRef.current = instance;

      const raf = (time: number) => {
        instance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }, 300);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      modalLenisRef.current?.destroy();
      modalLenisRef.current = null;
    };
  }, [item.id]);

  // Reset scroll position when switching item
  useEffect(() => {
    if (rightScrollRef.current) rightScrollRef.current.scrollTop = 0;
    if (containerRef.current) containerRef.current.scrollTop = 0;
  }, [item.id]);

  // Smooth clip-path entrance without leaving transform traps on the modal root
  useGSAP(
    () => {
      if (containerRef.current) {
        containerRef.current.style.willChange = 'clip-path';
      }

      const tl = gsap.timeline();

      tl.fromTo(
        containerRef.current,
        {
          clipPath: 'inset(100% 0% 0% 0%)',
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.75,
          ease: 'power4.out',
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
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.05, ease: 'power3.out' },
        '-=0.5'
      );

      tl.fromTo(
        '.modal-gallery-card',
        { opacity: 0, y: 26, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        '-=0.45'
      );
    },
    { scope: containerRef }
  );

  // Forward desktop mousewheel over fixed left column to right gallery stream cleanly
  useEffect(() => {
    const leftEl = leftPanelRef.current;
    if (!leftEl) return;

    const handleWheel = (e: WheelEvent) => {
      const rightEl = rightScrollRef.current;
      if (!rightEl) return;

      const isDesktopSplit = window.innerWidth >= 1024;
      if (
        shouldForwardLeftPanelWheel({
          isDesktopSplit,
          leftScrollHeight: leftEl.scrollHeight,
          leftClientHeight: leftEl.clientHeight,
          leftScrollTop: leftEl.scrollTop,
          deltaY: e.deltaY,
        })
      ) {
        e.preventDefault();
        const nextTop = computeForwardedScrollTop({
          currentScrollTop: modalLenisRef.current?.targetScroll ?? rightEl.scrollTop,
          scrollHeight: rightEl.scrollHeight,
          clientHeight: rightEl.clientHeight,
          deltaY: e.deltaY,
        });
        if (modalLenisRef.current) {
          modalLenisRef.current.scrollTo(nextTop, { duration: 0.5 });
        } else {
          rightEl.scrollTop = nextTop;
        }
      }
    };

    leftEl.addEventListener('wheel', handleWheel, { passive: false });
    return () => leftEl.removeEventListener('wheel', handleWheel);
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
      y: 12,
      duration: 0.3,
      stagger: 0.025,
      ease: 'power3.in',
    });

    tl.to(
      containerRef.current,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.45,
        ease: 'power4.inOut',
      },
      '-=0.12'
    );
  }, [onClose]);

  const galleryImages = item.gallery && item.gallery.length > 0 ? item.gallery : [item.image];

  const { handleNextImage, handlePrevImage } = useGalleryNavigation({
    activeImage,
    setActiveImage,
    gallery: galleryImages,
    onClose: handleClose,
  });

  const modalContent = (
    <div
      ref={containerRef}
      data-lenis-prevent
      data-testid="project-detail-modal"
      className="fixed inset-0 z-[100] bg-[#F4F3F0] w-full h-[100dvh] overflow-y-auto lg:overflow-hidden overflow-x-hidden overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      tabIndex={-1}
    >
      <div className="flex flex-col lg:flex-row w-full min-h-full lg:h-full relative">
        {/* LEFT PANEL: FIXED ON DESKTOP WITH HOMOGENEOUS ALABASTER + SOFT-PINK GRANULAR AURA */}
        <aside
          ref={leftPanelRef}
          data-lenis-prevent
          data-testid="project-detail-left"
          className="relative lg:w-[36%] w-full lg:h-full lg:shrink-0 lg:overflow-y-auto overflow-x-hidden bg-[#F4F3F0] text-[#0B0B0C] flex flex-col justify-between p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#0B0B0C]/10 z-20"
        >
          {/* Granular Soft-Pink Editorial Aura on the left panel */}
          <SectionRoseAura side="left" flipY={true} opacityClassName="opacity-[0.72]" />

          <div
            className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line z-20"
            aria-hidden="true"
          />

          <div className="relative z-10 modal-text-anim flex justify-between items-start gap-4 mb-10 lg:mb-0">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <RoseMicroDots />
                <p className="font-mono text-[10px] tracking-[0.16em] uppercase font-medium text-[#55555E] tabular-nums">
                  Exhibition {String(item.id).padStart(2, '0')}
                </p>
              </div>
              <h2
                id="project-title"
                className="font-serif italic text-5xl md:text-6xl font-light leading-none text-[#0B0B0C]"
              >
                {item.title}
              </h2>
            </div>

            <Magnetic strength={0.25}>
              <button
                onClick={handleClose}
                type="button"
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#0B0B0C] bg-white/80 hover:bg-white border border-[#0B0B0C]/12 hover:border-[#0B0B0C]/25 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 px-4 py-2 rounded-full min-h-[44px] shrink-0 cursor-pointer"
                aria-label="Fechar detalhes do projeto"
              >
                Fechar
                <X
                  size={18}
                  className="group-hover:rotate-90 transition-transform duration-300"
                  strokeWidth={1.4}
                />
              </button>
            </Magnetic>
          </div>

          <div
            className="relative z-10 lg:hidden modal-text-anim mb-6 text-[#55555E] animate-pulse"
            aria-hidden="true"
          >
            <ArrowDown size={22} />
          </div>

          <div className="relative z-10 hidden lg:block space-y-10 my-auto py-8">
            <div className="space-y-6 modal-text-anim">
              <div className="w-16 h-[2px] rose-gradient-line mb-6" aria-hidden="true" />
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

          <div className="relative z-10 pt-8 lg:pt-0 modal-text-anim">
            <Magnetic strength={0.2} className="w-full">
              <a
                href={getWhatsAppUrl(
                  `Olá, William! Vi o projeto "${item.title}" (${item.placement}) no portfólio e gostaria de solicitar um agendamento.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-tracking={`modal-cta-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="w-full bg-[#0B0B0C] text-white py-4 px-7 rounded-full flex justify-between items-center group hover:bg-[#222226] hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              >
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em]">
                  Solicitar Agendamento
                </span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </Magnetic>
          </div>
        </aside>

        {/* RIGHT PANEL: INDEPENDENTLY SCROLLABLE IMAGE STREAM WITH ISOLATED LENIS + ALTERNATING ORGANIC ROSE AURAS */}
        <div
          ref={rightScrollRef}
          data-lenis-prevent
          data-testid="project-detail-right"
          className="lg:w-[64%] w-full lg:h-full lg:overflow-y-auto overscroll-contain bg-[#F4F3F0] relative z-10"
        >
          <div ref={rightContentRef} className="relative min-h-full w-full overflow-x-clip">
            {/* Organic soft-pink granular gradients in opposing positions without vertical overlap seams */}
            {galleryImages.length > 4 ? (
              <>
                <SectionRoseAura
                  side="right"
                  flipY={false}
                  positionClassName="inset-x-0 top-0 h-[44%]"
                  opacityClassName="opacity-[0.82]"
                />
                <SectionRoseAura
                  side="left"
                  flipY={true}
                  positionClassName="inset-x-0 bottom-0 h-[44%]"
                  opacityClassName="opacity-[0.76]"
                />
              </>
            ) : (
              <SectionRoseAura
                side="right"
                flipY={false}
                positionClassName="inset-0"
                opacityClassName="opacity-[0.82]"
              />
            )}

            <div className="relative z-10 p-8 md:p-12 pb-24 lg:pb-16 columns-1 sm:columns-2 gap-8 space-y-8">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  className="modal-gallery-card w-full relative overflow-hidden cursor-zoom-in group outline-none block text-left break-inside-avoid rounded-lg border border-[#0B0B0C]/10 hover:border-[#0B0B0C]/25 bg-white transition-colors duration-300 will-change-transform"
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
                    imgClassName="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                  />
                  <div className="absolute inset-0 bg-[#0B0B0C]/0 group-hover:bg-[#0B0B0C]/25 transition-colors duration-500 flex items-center justify-center pointer-events-none z-10">
                    <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-white/95 border border-[#0B0B0C]/15 px-5 py-2.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <span className="text-[#0B0B0C] font-mono text-[11px] uppercase tracking-[0.16em] font-medium">
                        Ampliar
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeImage && (
        <Lightbox
          imageSrc={activeImage}
          gallery={galleryImages}
          onSelectImage={setActiveImage}
          onClose={() => setActiveImage(null)}
          onNext={galleryImages.length > 1 ? handleNextImage : undefined}
          onPrev={galleryImages.length > 1 ? handlePrevImage : undefined}
        />
      )}
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
};

export default ProjectDetail;
