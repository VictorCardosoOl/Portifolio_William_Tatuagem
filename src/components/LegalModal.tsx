'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { TEXTOS_GERAIS } from '@/config/data';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useModalBehavior } from '@/hooks/useModalBehavior';
import { subscribeAppEvent } from '@/utils/events';

interface LegalModalProps {
  isOpen?: boolean;
  initialTab?: 'privacy' | 'terms';
  onClose?: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen: controlledIsOpen,
  initialTab: controlledInitialTab = 'privacy',
  onClose: controlledOnClose,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(controlledInitialTab);
  const modalRef = useRef<HTMLDivElement>(null);

  const isModalOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalOpen;

  const handleClose = useCallback(() => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalOpen(false);
    }
  }, [controlledOnClose]);

  useFocusTrap(modalRef, isModalOpen);
  useModalBehavior(isModalOpen, handleClose);

  useEffect(() => {
    return subscribeAppEvent('open-legal-modal', (detail) => {
      if (detail?.tab) {
        setActiveTab(detail.tab);
      }
      setInternalOpen(true);
    });
  }, []);

  if (!isModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#0B0B0C]/55 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#F4F3F0] text-[#0B0B0C] border border-[#0B0B0C]/15 rounded-lg shadow-lg flex flex-col overflow-hidden outline-none"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="h-[2px] w-full rose-gradient-line shrink-0" aria-hidden="true" />
        {/* Header do Modal */}
        <div className="flex items-center justify-between p-6 md:p-8 border-b border-[#0B0B0C]/10 bg-white shrink-0">
          <div>
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase font-medium text-[#55555E] block mb-1">
              {TEXTOS_GERAIS.marca} · Transparência
            </span>
            <h2
              id="legal-modal-title"
              className="font-serif italic text-2xl md:text-3xl font-light text-[#0B0B0C]"
            >
              {activeTab === 'privacy'
                ? 'Política de Privacidade & LGPD'
                : 'Termos de Uso & Propriedade'}
            </h2>
          </div>

          <button
            onClick={handleClose}
            type="button"
            className="p-3 rounded-md hover:bg-[#0B0B0C]/5 transition-colors text-[#0B0B0C] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Fechar janela de termos e privacidade"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abas */}
        <div
          className="flex border-b border-[#0B0B0C]/10 bg-[#EAE8E2] shrink-0"
          role="tablist"
        >
          <button
            onClick={() => setActiveTab('privacy')}
            type="button"
            role="tab"
            aria-selected={activeTab === 'privacy'}
            className={`flex-1 py-3 px-4 font-sans text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-2 transition-colors min-h-[44px] cursor-pointer ${
              activeTab === 'privacy'
                ? 'bg-[#F4F3F0] text-[#0B0B0C] border-b-2 border-[#DF86A7]'
                : 'text-[#55555E] hover:text-[#0B0B0C]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Privacidade & Dados
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            type="button"
            role="tab"
            aria-selected={activeTab === 'terms'}
            className={`flex-1 py-3 px-4 font-sans text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-2 transition-colors min-h-[44px] cursor-pointer ${
              activeTab === 'terms'
                ? 'bg-[#F4F3F0] text-[#0B0B0C] border-b-2 border-[#DF86A7]'
                : 'text-[#55555E] hover:text-[#0B0B0C]'
            }`}
          >
            <FileText className="w-4 h-4" />
            Termos & Condições
          </button>
        </div>

        {/* Conteúdo com Scroll */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-sm font-sans leading-relaxed text-[#55555E]">
          {activeTab === 'privacy' ? (
            <>
              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">
                  1. Compromisso com sua Privacidade
                </h3>
                <p>
                  O estúdio <strong>{TEXTOS_GERAIS.marca}</strong> valoriza a sua privacidade. Esta
                  política descreve como tratamos seus dados ao navegar neste site de portfólio
                  autoral, em conformidade com a{' '}
                  <strong>Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)</strong>.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">
                  2. Quais dados coletamos?
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Dados de Navegação Anônimos:</strong> Apenas se você aceitar cookies
                    analíticos no banner (Google Analytics), coletamos páginas visitadas, tempo de
                    permanência e interações com imagens para aprimoramento da experiência.
                  </li>
                  <li>
                    <strong>Dados de Contato:</strong> Ao clicar nos botões de WhatsApp ou e-mail,
                    você será direcionado para esses canais externos. Não armazenamos seus dados de
                    conversa em banco de dados neste site.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">3. Uso de Cookies</h3>
                <p>
                  Utilizamos apenas cookies essenciais para funcionamento das preferências de
                  consentimento, além de cookies analíticos estritamente opcionais.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">4. Seus Direitos</h3>
                <p>
                  Você pode revogar o consentimento a qualquer momento limpando os dados de
                  navegação do seu navegador. Dúvidas sobre privacidade podem ser enviadas
                  diretamente para o canal de contato oficial.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">
                  1. Propriedade Intelectual e Autoria
                </h3>
                <p>
                  Todas as imagens, fotografias de tatuagens, desenhos conceituais, flashes e textos
                  presentes neste website são de autoria exclusiva de{' '}
                  <strong>William Siqueira</strong> e protegidos pela{' '}
                  <strong>Lei de Direitos Autorais (Lei nº 9.610/1998)</strong>.
                </p>
                <p className="mt-2 text-[#0B0B0C] font-semibold">
                  É expressamente proibida a cópia, reprodução, comercialização ou tatuagem não
                  autorizada de qualquer arte autoral aqui exibida.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">
                  2. Agendamentos e Procedimento
                </h3>
                <p>
                  Todas as sessões são realizadas exclusivamente com horário marcado em estúdio
                  privado em Pinheiros, São Paulo - SP. O agendamento é formalizado diretamente via
                  WhatsApp com pagamento de sinal compensatório.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-[#0B0B0C] mb-2">
                  3. Requisitos Obrigatórios
                </h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Ser maior de 18 anos completos na data da sessão (documento oficial com foto
                    exigido no atendimento presencial).
                  </li>
                  <li>
                    Seguir rigorosamente as orientações do protocolo de pré-sessão e pós-cuidado
                    informadas na seção de cuidados.
                  </li>
                </ul>
              </section>
            </>
          )}
        </div>

        {/* Rodapé do Modal */}
        <div className="p-4 md:p-6 border-t border-[#0B0B0C]/10 bg-white flex justify-end shrink-0">
          <button
            onClick={handleClose}
            type="button"
            className="px-6 py-2.5 bg-[#0B0B0C] text-white rounded-md text-xs uppercase tracking-widest font-semibold hover:bg-[#222226] transition-colors min-h-[44px] cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
