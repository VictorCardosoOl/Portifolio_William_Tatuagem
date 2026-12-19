'use client';

import React, { useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { normalizeImageUrl } from './ProgressiveImage';
import { SectionRoseAura } from './SectionRoseAura';

interface LightboxProps {
  imageSrc: string;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ imageSrc, onClose, onNext, onPrev }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [prevImageSrc, setPrevImageSrc] = useState(imageSrc);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(containerRef, true);

  if (prevImageSrc !== imageSrc) {
    setPrevImageSrc(imageSrc);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }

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
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || scale <= 1) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      tabIndex={-1}
      data-lenis-prevent
      data-testid="gallery-lightbox"
      className="fixed inset-0 z-[110] bg-[#F4F3F0]/98 backdrop-blur-md flex items-center justify-center p-4 md:p-12 transition-opacity duration-300 ease-out outline-none overscroll-contain overflow-hidden"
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

      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-6 right-6 w-12 h-12 text-[#0B0B0C] hover:text-white transition-colors z-50 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
        aria-label="Fechar visualizador de imagem"
        type="button"
      >
        <X size={22} strokeWidth={1.5} />
      </button>

      {onPrev && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          type="button"
          className="absolute left-6 w-12 h-12 text-[#0B0B0C] hover:text-white transition-colors z-50 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={26} strokeWidth={1.5} />
        </button>
      )}

      <div
        className="relative z-10 max-w-full max-h-full flex items-center justify-center overflow-visible"
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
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
            cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
          }}
          className="max-w-[88vw] max-h-[84vh] object-contain rounded-lg border border-[#0B0B0C]/10 bg-white select-none"
          draggable={false}
        />
      </div>

      {onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          type="button"
          className="absolute right-6 w-12 h-12 text-[#0B0B0C] hover:text-white transition-colors z-50 bg-white/95 hover:bg-[#0B0B0C] rounded-full border border-[#0B0B0C]/15 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#0B0B0C] cursor-pointer"
          aria-label="Próxima imagem"
        >
          <ChevronRight size={26} strokeWidth={1.5} />
        </button>
      )}
    </div>
  );
};
export default Lightbox;
