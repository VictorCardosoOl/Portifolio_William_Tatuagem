import { useEffect } from 'react';
import { useScroll } from '@/context/ScrollContext';

/**
 * Hook unificado para gerenciar bloqueio de scroll (nativo + Lenis)
 * e fechamento via tecla Escape em modais.
 */
export function useModalBehavior(isOpen: boolean, onClose: () => void): void {
  const { stopScroll, startScroll } = useScroll();

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    stopScroll();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      startScroll();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, stopScroll, startScroll]);
}
