'use client';

import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import Lenis from 'lenis';
import { useScroll } from '@/context/ScrollContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import {
  LENIS_MODAL_CONFIG,
  SPRING_MODAL_ENTER,
  TWEEN_MODAL_EXIT,
  lenisExponentialEasing,
} from '@/utils/motionTokens';

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  maxWidthClassName?: string;
  children: React.ReactNode;
}

/**
 * Heavy Luxury portal modal/sheet with:
 * - Isolated Lenis smooth scroll initialized after spring settle (300ms)
 * - Spring entrance & clean tween exit (zero tail drag)
 * - Mobile vertical drag-to-dismiss gesture
 * - Full background scroll lock (Lenis + html/body) and Escape handling
 */
export const ContentModal: React.FC<ContentModalProps> = ({
  isOpen,
  onClose,
  ariaLabelledBy,
  ariaLabel,
  maxWidthClassName = 'max-w-2xl',
  children,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const scrollContentRef = useRef<HTMLDivElement>(null);
  const { stopScroll, startScroll } = useScroll();

  useFocusTrap(sheetRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    stopScroll();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      startScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, stopScroll, startScroll]);

  // Isolated Lenis inside modal scroll wrapper after 300ms spring entrance
  useEffect(() => {
    if (!isOpen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let modalLenis: Lenis | null = null;
    let rafId = 0;

    const timer = window.setTimeout(() => {
      const wrapper = scrollWrapperRef.current;
      const content = scrollContentRef.current;
      if (!wrapper || !content) return;

      modalLenis = new Lenis({
        wrapper,
        content,
        ...LENIS_MODAL_CONFIG,
        easing: lenisExponentialEasing,
      });

      const raf = (time: number) => {
        modalLenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    }, 300);

    return () => {
      window.clearTimeout(timer);
      window.cancelAnimationFrame(rafId);
      modalLenis?.destroy();
    };
  }, [isOpen]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 200) {
      onClose();
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[9998] flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-8"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <motion.div
            key="content-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: TWEEN_MODAL_EXIT }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B0B0C]/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Sheet */}
          <motion.div
            key="content-modal-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={ariaLabelledBy}
            aria-label={ariaLabel}
            tabIndex={-1}
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: SPRING_MODAL_ENTER }}
            exit={{ opacity: 0, y: 36, scale: 0.98, transition: TWEEN_MODAL_EXIT }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.2 }}
            onDragEnd={handleDragEnd}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-[9999] w-full ${maxWidthClassName} max-h-[92dvh] bg-[#F4F3F0] text-[#0B0B0C] border border-[#0B0B0C]/15 shadow-2xl flex flex-col overflow-hidden outline-none rounded-t-2xl sm:rounded-xl will-change-transform`}
          >
            {/* Subtle mobile drag handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-white shrink-0" aria-hidden="true">
              <div className="w-10 h-1 rounded-full bg-[#0B0B0C]/20" />
            </div>

            <div
              ref={scrollWrapperRef}
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col"
            >
              <div ref={scrollContentRef} className="flex flex-col flex-1">
                {children}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ContentModal;
