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
      className={`fixed right-6 z-[60] bg-[#0B0B0C] text-white p-3.5 rounded-md border border-[#0B0B0C]/15 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group min-w-[48px] min-h-[48px] flex items-center justify-center outline-none cursor-pointer ${
        cookieBannerVisible ? 'bottom-28 md:bottom-6' : 'bottom-6'
      } ${
        !isVisible
          ? 'opacity-0 scale-50 pointer-events-none translate-y-10'
          : 'opacity-100 scale-100 pointer-events-auto translate-y-0 hover:bg-[#222226] hover:-translate-y-px active:scale-[0.98]'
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
