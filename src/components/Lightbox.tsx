'use client';

import React, { useState, useRef } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { normalizeImageUrl } from './ProgressiveImage';
import { SectionRoseAura } from './SectionRoseAura';
import { Magnetic } from './ui/Magnetic';
import {
  SPRING_GALLERY_SWIPE,
  TWEEN_MODAL_EXIT,
  computeSwipePower,
} from '@/utils/motionTokens';

interface LightboxProps {
  imageSrc: string;
  gallery?: string[];
  onSelectImage?: (url: string) => void;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

const SWIPE_CONFIDENCE_THRESHOLD = 10000;

export const Lightbox: React.FC<LightboxProps> = ({
  imageSrc,
  gallery = [],
  onSelectImage,
  onClose,
  onNext,
  onPrev,
}) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState(1);
  const [prevImageSrc, setPrevImageSrc] = useState(imageSrc);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(containerRef, true);

  if (prevImageSrc !== imageSrc) {
    setPrevImageSrc(imageSrc);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }

  const triggerNext = () => {
    setDirection(1);
    onNext?.();
  };

  const triggerPrev = () => {
    setDirection(-1);
    onPrev?.();
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();

    setScale((prev) => {
      const zoomFactor = -e.deltaY * 0.002;
      const newScale = Math.min(Math.max(prev + zoomFactor, 0.5), 5);
      if (newScale <= 1) {
        setPosition({ x: 0, y: 0 });
      }
      return newScale;
    });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (scale <= 1) return;
    setIsDraggingPan(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingPan || scale <= 1) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = () => {
    setIsDraggingPan(false);
  };

  const handleSwipeEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (scale > 1) return;
    const swipe = computeSwipePower(info.offset.x, info.velocity.x);
    if (swipe < -SWIPE_CONFIDENCE_THRESHOLD && onNext) {
      triggerNext();
    } else if (swipe > SWIPE_CONFIDENCE_THRESHOLD && onPrev) {
      triggerPrev();
    }
  };

  const activeIdx = gallery.indexOf(imageSrc);

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      data-lenis-prevent
      data-testid="gallery-lightbox"
      className="group fixed inset-0 z-[110] bg-[#F4F3F0]/98 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-10 outline-none overscroll-contain overflow-hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de imagem em tela cheia"
      onWheel={(e) => {
        e.stopPropagation();
      }}
    >
      {/* Matching Archival Editorial Light granular rose aura */}
      <SectionRoseAura side="right" flipY={false} opacityClassName="opacity-[0.75]" />
      <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line z-50" aria-hidden="true" />

      {scale !== 1 && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[#0B0B0C] text-xs font-mono tracking-[0.14em] uppercase bg-white/95 border border-[#0B0B0C]/15 px-4 py-1.5 rounded-full z-50 tabular-nums">
          Zoom: {Math.round(scale * 100)}%
        </div>
      )}

      <div className="absolute top-6 right-6 z-50">
        <Magnetic strength={0.28}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="group/close w-12 h-12 text-[#0B0B0C] hover:text-white transition-all duration-300 hover:-translate-y-0.5 active:scale-95 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
            aria-label="Fechar visualizador de imagem"
            type="button"
          >
            <X
              size={22}
              strokeWidth={1.5}
              className="group-hover/close:rotate-90 transition-transform duration-300"
            />
          </button>
        </Magnetic>
      </div>

      {/* Directional Side Arrows (revealed smoothly on group-hover / focus) */}
      {onPrev && (
        <div className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 md:opacity-65 md:group-hover:opacity-100 transition-opacity duration-300">
          <Magnetic strength={0.28}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerPrev();
              }}
              type="button"
              className="w-12 h-12 text-[#0B0B0C] hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
              aria-label="Imagem anterior"
            >
              <ChevronLeft size={26} strokeWidth={1.5} />
            </button>
          </Magnetic>
        </div>
      )}

      {/* Main Directional Swipe & Blur Image Stage */}
      <div
        className="relative z-10 flex-1 w-full flex items-center justify-center overflow-visible"
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={imageSrc}
            custom={direction}
            initial={{
              opacity: 0,
              x: direction > 0 ? 50 : -50,
              scale: 1.04,
              filter: 'blur(4px)',
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: 'blur(0px)',
              transition: {
                x: SPRING_GALLERY_SWIPE,
                opacity: { duration: 0.35 },
                scale: { duration: 0.45 },
                filter: { duration: 0.35 },
              },
            }}
            exit={{
              opacity: 0,
              x: direction > 0 ? -50 : 50,
              scale: 0.96,
              filter: 'blur(4px)',
              transition: { ...TWEEN_MODAL_EXIT, duration: 0.28 },
            }}
            drag={scale <= 1 && (onNext || onPrev) ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleSwipeEnd}
            className="flex items-center justify-center"
          >
            <img
              src={normalizeImageUrl(imageSrc)}
              alt="Visualização ampliada da tatuagem"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                cursor: scale > 1 ? (isDraggingPan ? 'grabbing' : 'grab') : 'zoom-in',
                transition: isDraggingPan ? 'none' : 'transform 0.1s ease-out',
              }}
              className={`max-w-[88vw] ${gallery.length > 1 ? 'max-h-[72vh]' : 'max-h-[84vh]'} object-contain rounded-lg border border-[#0B0B0C]/10 bg-white select-none`}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {onNext && (
        <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 md:opacity-65 md:group-hover:opacity-100 transition-opacity duration-300">
          <Magnetic strength={0.28}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                triggerNext();
              }}
              type="button"
              className="w-12 h-12 text-[#0B0B0C] hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
              aria-label="Próxima imagem"
            >
              <ChevronRight size={26} strokeWidth={1.5} />
            </button>
          </Magnetic>
        </div>
      )}

      {/* Interactive Editorial Thumbnail Strip */}
      {gallery.length > 1 && onSelectImage && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-20 mt-4 flex items-center gap-2.5 overflow-x-auto max-w-[92vw] px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#0B0B0C]/10"
          role="list"
          aria-label="Miniaturas da galeria"
        >
          {gallery.map((url, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={url + idx}
                type="button"
                onClick={() => {
                  setDirection(idx >= activeIdx ? 1 : -1);
                  onSelectImage(url);
                }}
                aria-label={`Ver imagem ${idx + 1} de ${gallery.length}`}
                aria-current={isCurrent ? 'true' : undefined}
                className={`relative w-12 h-12 rounded-md overflow-hidden shrink-0 transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'grayscale-0 opacity-100 scale-105 ring-2 ring-[#DF86A7]'
                    : 'grayscale opacity-40 hover:grayscale-0 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img
                  src={normalizeImageUrl(url)}
                  alt=""
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default Lightbox;
