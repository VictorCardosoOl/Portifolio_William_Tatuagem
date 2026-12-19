'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { useCookieVisibility } from '@/hooks/useCookieVisibility';
import { useScrollThreshold } from '@/hooks/useSmartScroll';
import { dispatchAppEvent } from '@/utils/events';
import { Magnetic } from './ui/Magnetic';
import { EASE_EDITORIAL } from '@/utils/motionTokens';

const ChatWidget: React.FC = () => {
  const cookieBannerVisible = useCookieVisibility();
  const isVisible = useScrollThreshold(500);
  const [hovered, setHovered] = useState(false);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatchAppEvent('open-whatsapp-modal', { contexto: 'Botão Flutuante (Chat Widget)' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="floating-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_EDITORIAL } }}
          exit={{ opacity: 0, y: 16, transition: { duration: 0.3, ease: 'easeInOut' } }}
          className={`fixed right-6 z-[60] flex items-center gap-3 ${
            cookieBannerVisible ? 'bottom-28 md:bottom-6' : 'bottom-6'
          }`}
        >
          <AnimatePresence>
            {hovered && (
              <motion.span
                key="cta-tooltip"
                initial={{ opacity: 0, x: 10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1, transition: { duration: 0.2, ease: EASE_EDITORIAL } }}
                exit={{ opacity: 0, x: 8, scale: 0.95, transition: { duration: 0.15 } }}
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#0B0B0C]/12 text-[#0B0B0C] font-mono text-[10px] uppercase tracking-[0.16em] font-semibold shadow-sm pointer-events-none whitespace-nowrap"
              >
                Solicitar Orçamento
              </motion.span>
            )}
          </AnimatePresence>

          <Magnetic strength={0.3}>
            <button
              onClick={handleOpenModal}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              type="button"
              className="bg-[#0B0B0C] text-white w-14 h-14 rounded-full border border-[#0B0B0C]/15 shadow-sm transition-all duration-300 hover:bg-[#222226] hover:-translate-y-0.5 active:scale-95 group flex items-center justify-center outline-none cursor-pointer"
              aria-label="Iniciar consulta e orçamento no WhatsApp com o Tatuador"
              data-tracking="chat-widget-whatsapp-direct"
            >
              <MessageSquare
                className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6"
                strokeWidth={1.5}
              />
            </button>
          </Magnetic>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatWidget;
