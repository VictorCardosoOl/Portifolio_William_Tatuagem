'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';
import { useCookieVisibility } from '@/hooks/useCookieVisibility';
import { useScrollThreshold } from '@/hooks/useSmartScroll';
import { dispatchAppEvent } from '@/utils/events';

const ChatWidget: React.FC = () => {
  const cookieBannerVisible = useCookieVisibility();
  const isVisible = useScrollThreshold(80);

  const handleOpenModal = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatchAppEvent('open-whatsapp-modal', { contexto: 'Botão Flutuante (Chat Widget)' });
  };

  return (
    <button
      onClick={handleOpenModal}
      type="button"
      className={`fixed right-6 z-[60] bg-ink-black dark:bg-paper-light text-paper-light dark:text-ink-black p-4 rounded-full shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group min-w-[48px] min-h-[48px] flex items-center justify-center focus-visible:ring-2 focus-visible:ring-amber-500 outline-none cursor-pointer ${
        cookieBannerVisible ? 'bottom-28 md:bottom-6' : 'bottom-6'
      } ${
        !isVisible
          ? 'opacity-0 scale-50 pointer-events-none translate-y-10'
          : 'opacity-100 scale-100 pointer-events-auto translate-y-0 hover:scale-110 active:scale-95'
      }`}
      aria-label="Iniciar consulta e orçamento no WhatsApp com o Tatuador"
      data-tracking="chat-widget-whatsapp-direct"
    >
      <MessageSquare
        className="w-6 h-6 transition-transform duration-300 group-hover:rotate-6"
        strokeWidth={1.5}
      />
    </button>
  );
};

export default ChatWidget;
