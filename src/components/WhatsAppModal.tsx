'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { X, Compass, Check, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, TEXTOS_GERAIS } from '@/config/data';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useModalBehavior } from '@/hooks/useModalBehavior';
import { subscribeAppEvent } from '@/utils/events';

interface WhatsAppModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  contextoInicial?: string;
}

type SimNao = 'sim' | 'nao';

interface BinaryToggleGroupProps {
  labelId: string;
  value: SimNao;
  onChange: (value: SimNao) => void;
  compact?: boolean;
}

const BinaryToggleGroup: React.FC<BinaryToggleGroupProps> = ({
  labelId,
  value,
  onChange,
  compact = false,
}) => {
  const paddingClass = compact ? 'py-2 px-3' : 'py-2 px-4';
  const gridGapClass = compact ? 'gap-2' : 'gap-3 max-w-xs';

  return (
    <div className={`grid grid-cols-2 ${gridGapClass}`} role="group" aria-labelledby={labelId}>
      {(['sim', 'nao'] as const).map((option) => {
        const isSelected = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={`${paddingClass} text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              isSelected
                ? 'bg-ink-black dark:bg-white text-paper-light dark:text-ink-black border-transparent shadow-sm'
                : 'bg-transparent border-ink-black/20 dark:border-white/15 text-ink-medium dark:text-gray-400 hover:text-ink-black dark:hover:text-white'
            }`}
          >
            {option === 'sim' ? 'Sim' : 'Não'}
          </button>
        );
      })}
    </div>
  );
};

const ESTILOS_DISPONIVEIS = [
  'Neotradicional',
  'Blackwork & Texturas',
  'Pontilhismo',
  'Handpoke / Poke tattoo',
  'Fine Line Minimalista',
  'Flash Autoral',
  'Outro Estilo',
];

const LOCAIS_CORPO = [
  'Antebraço',
  'Braço / Bíceps',
  'Ombro / Trapézio',
  'Peito',
  'Costelas',
  'Costas',
  'Coxa',
  'Panturrilha',
  'Tornozelo / Pé',
  'Mão / Dedos',
  'Pescoço',
  'Outro local',
];

function formatSanitizedSize(rawSize: string, isUnsure: boolean): string {
  if (isUnsure) {
    return 'não tenho certeza do tamanho exato ainda (preciso de ajuda para medir)';
  }
  const parsed = Number.parseInt(rawSize.trim(), 10);
  if (Number.isNaN(parsed)) {
    return 'aproximadamente 10 a 15 cm';
  }
  const clamped = Math.min(Math.max(parsed, 1), 120);
  return `${clamped} cm`;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  contextoInicial,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const [origemContexto, setOrigemContexto] = useState<string | undefined>(contextoInicial);
  const [tamanhoCm, setTamanhoCm] = useState('');
  const [semIdeiaTamanho, setSemIdeiaTamanho] = useState(false);

  const [temEstilo, setTemEstilo] = useState<SimNao>('sim');
  const [estiloSelecionado, setEstiloSelecionado] = useState('Neotradicional');

  const [primeiraTatuagem, setPrimeiraTatuagem] = useState<SimNao>('nao');
  const [aceitaSugestoes, setAceitaSugestoes] = useState<SimNao>('sim');
  const [localCorpo, setLocalCorpo] = useState('Antebraço');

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
    return subscribeAppEvent('open-whatsapp-modal', (detail) => {
      if (detail?.contexto) {
        setOrigemContexto(detail.contexto);
      }
      if (detail?.estilo) {
        setTemEstilo('sim');
        setEstiloSelecionado(detail.estilo);
      }
      setInternalOpen(true);
    });
  }, []);

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tamanhoTexto = formatSanitizedSize(tamanhoCm, semIdeiaTamanho);

    const estiloTexto =
      temEstilo === 'sim'
        ? `no estilo ${estiloSelecionado}`
        : 'ainda aberto(a) a definir o estilo com você';

    const primeiraTexto =
      primeiraTatuagem === 'sim' ? 'Será minha primeira tatuagem.' : 'Já tenho outras tatuagens.';

    const sugestoesTexto =
      aceitaSugestoes === 'sim'
        ? 'Estou super aberto(a) às suas sugestões artísticas.'
        : 'Tenho uma ideia bem fechada em mente.';

    const mensagemFinal = `Olá, William! Gostaria de fazer um orçamento para uma tatuagem autoral com você.${origemContexto ? ` (Origem: ${origemContexto})` : ''}

Pretendo tatuar na região do(a) ${localCorpo}, com tamanho estimado de ${tamanhoTexto}, ${estiloTexto}.

${primeiraTexto} ${sugestoesTexto}

Como está sua disponibilidade de agenda para darmos andamento?`;

    const url = getWhatsAppUrl(mensagemFinal);
    window.open(url, '_blank', 'noopener,noreferrer');
    handleClose();
  };

  return (
    <div
      className="fixed inset-0 z-[130] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[92vh] bg-paper-light dark:bg-[#141312] text-ink-black dark:text-[#E8E6E1] border border-ink-black/10 dark:border-white/10 shadow-[0_25px_70px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden outline-none rounded-sm transition-all"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-ink-black/20 via-ink-black to-ink-black/20 dark:from-white/10 dark:via-white/70 dark:to-white/10 shrink-0"></div>

        {/* Header Editorial */}
        <div className="flex items-start justify-between px-6 pt-6 pb-5 md:px-10 md:pt-8 md:pb-6 border-b border-ink-black/10 dark:border-white/10 shrink-0 bg-[#F4F2EC]/60 dark:bg-[#181615]">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-ink-black dark:bg-white inline-block"></span>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-ink-medium dark:text-gray-400">
                {TEXTOS_GERAIS.marca} • Atendimento Exclusivo
              </span>
            </div>
            <h2
              id="whatsapp-modal-title"
              className="font-serif italic text-3xl sm:text-4xl font-light text-ink-black dark:text-white leading-[1.05]"
            >
              Consulta de Projeto
            </h2>
            <p className="font-sans text-xs text-ink-medium dark:text-gray-400 mt-1 font-light tracking-wide">
              Responda estas breves perguntas para direcionarmos seu orçamento com precisão no
              WhatsApp.
            </p>
          </div>

          <button
            onClick={handleClose}
            type="button"
            className="p-2.5 rounded-full hover:bg-ink-black/5 dark:hover:bg-white/10 transition-colors text-ink-black dark:text-white min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer"
            aria-label="Fechar formulário"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Formulário com Scroll Suave */}
        <form
          onSubmit={handleSubmit}
          className="px-6 py-6 md:px-10 md:py-8 overflow-y-auto space-y-7 text-sm font-sans"
        >
          {/* Card Pergunta 1: Tamanho */}
          <div className="p-4 sm:p-5 bg-white/70 dark:bg-[#1a1917] border border-ink-black/5 dark:border-white/5 rounded-sm space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="tattoo-size-cm"
                className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-ink-black dark:text-white flex items-center gap-2"
              >
                <span className="font-mono text-ink-medium dark:text-gray-500 font-normal">
                  01.
                </span>
                Qual o tamanho aproximado da tatuagem?
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
              <div className="sm:col-span-5 relative">
                <input
                  id="tattoo-size-cm"
                  type="number"
                  min="1"
                  max="120"
                  placeholder="Ex: 15"
                  value={tamanhoCm}
                  disabled={semIdeiaTamanho}
                  onChange={(e) => setTamanhoCm(e.target.value)}
                  className="w-full bg-[#FAF9F5] dark:bg-[#121110] border border-ink-black/15 dark:border-white/15 px-3.5 py-2.5 text-sm text-ink-black dark:text-white focus:outline-none focus:border-ink-black dark:focus:border-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-medium"
                />
                <span
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-ink-medium dark:text-gray-400"
                  aria-hidden="true"
                >
                  CM
                </span>
              </div>

              <div className="sm:col-span-7">
                <button
                  type="button"
                  aria-pressed={semIdeiaTamanho}
                  onClick={() => {
                    const next = !semIdeiaTamanho;
                    setSemIdeiaTamanho(next);
                    if (next) setTamanhoCm('');
                  }}
                  className={`w-full py-2.5 px-3.5 border text-xs flex items-center justify-center gap-2.5 transition-all cursor-pointer font-medium ${
                    semIdeiaTamanho
                      ? 'bg-ink-black text-paper-light dark:bg-white dark:text-ink-black border-transparent shadow-sm'
                      : 'border-dashed border-ink-black/25 dark:border-white/20 text-ink-medium dark:text-gray-300 hover:border-ink-black dark:hover:border-white hover:text-ink-black dark:hover:text-white'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${
                      semIdeiaTamanho
                        ? 'border-transparent bg-paper-light text-ink-black dark:bg-ink-black dark:text-white'
                        : 'border-gray-400'
                    }`}
                  >
                    {semIdeiaTamanho && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span>Não faço ideia, nem sei medir</span>
                </button>
              </div>
            </div>
          </div>

          {/* Card Pergunta 2: Estilo */}
          <div className="p-4 sm:p-5 bg-white/70 dark:bg-[#1a1917] border border-ink-black/5 dark:border-white/5 rounded-sm space-y-3.5">
            <span
              id="label-tem-estilo"
              className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-ink-black dark:text-white"
            >
              <span className="font-mono text-ink-medium dark:text-gray-500 font-normal">02.</span>{' '}
              Tem um estilo de tatuagem em mente?
            </span>

            <BinaryToggleGroup
              labelId="label-tem-estilo"
              value={temEstilo}
              onChange={setTemEstilo}
            />

            {temEstilo === 'sim' && (
              <div className="mt-3 pt-3 border-t border-ink-black/5 dark:border-white/5 animate-fadeIn">
                <label
                  htmlFor="tattoo-style-select"
                  className="text-[10px] uppercase tracking-wider font-bold text-ink-medium dark:text-gray-400 block mb-1.5"
                >
                  Selecione o estilo autoral desejado:
                </label>
                <select
                  id="tattoo-style-select"
                  value={estiloSelecionado}
                  onChange={(e) => setEstiloSelecionado(e.target.value)}
                  className="w-full bg-[#FAF9F5] dark:bg-[#121110] border border-ink-black/15 dark:border-white/15 px-3.5 py-2.5 text-sm text-ink-black dark:text-white focus:outline-none focus:border-ink-black dark:focus:border-white transition-colors cursor-pointer"
                >
                  {ESTILOS_DISPONIVEIS.map((estilo) => (
                    <option
                      key={estilo}
                      value={estilo}
                      className="bg-paper-light dark:bg-[#1a1917] text-ink-black dark:text-white"
                    >
                      {estilo}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Card Perguntas 3 & 4: Primeira Tatuagem + Aceita Sugestões */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primeira Tatuagem */}
            <div className="p-4 sm:p-5 bg-white/70 dark:bg-[#1a1917] border border-ink-black/5 dark:border-white/5 rounded-sm space-y-3">
              <span
                id="label-primeira-tattoo"
                className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-ink-black dark:text-white"
              >
                <span className="font-mono text-ink-medium dark:text-gray-500 font-normal">
                  03.
                </span>{' '}
                Primeira tatuagem?
              </span>
              <BinaryToggleGroup
                labelId="label-primeira-tattoo"
                value={primeiraTatuagem}
                onChange={setPrimeiraTatuagem}
                compact
              />
            </div>

            {/* Aceita Sugestões */}
            <div className="p-4 sm:p-5 bg-white/70 dark:bg-[#1a1917] border border-ink-black/5 dark:border-white/5 rounded-sm space-y-3">
              <span
                id="label-aceita-sugestoes"
                className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-ink-black dark:text-white"
              >
                <span className="font-mono text-ink-medium dark:text-gray-500 font-normal">
                  04.
                </span>{' '}
                Aceita sugestões?
              </span>
              <BinaryToggleGroup
                labelId="label-aceita-sugestoes"
                value={aceitaSugestoes}
                onChange={setAceitaSugestoes}
                compact
              />
            </div>
          </div>

          {/* Card Pergunta 5: Parte do Corpo */}
          <div className="p-4 sm:p-5 bg-white/70 dark:bg-[#1a1917] border border-ink-black/5 dark:border-white/5 rounded-sm space-y-2.5">
            <label
              htmlFor="tattoo-body-placement"
              className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-ink-black dark:text-white"
            >
              <span className="font-mono text-ink-medium dark:text-gray-500 font-normal">05.</span>{' '}
              Qual parte do corpo pretende tatuar?
            </label>
            <select
              id="tattoo-body-placement"
              value={localCorpo}
              onChange={(e) => setLocalCorpo(e.target.value)}
              className="w-full bg-[#FAF9F5] dark:bg-[#121110] border border-ink-black/15 dark:border-white/15 px-3.5 py-2.5 text-sm text-ink-black dark:text-white focus:outline-none focus:border-ink-black dark:focus:border-white transition-colors cursor-pointer"
            >
              {LOCAIS_CORPO.map((local) => (
                <option
                  key={local}
                  value={local}
                  className="bg-paper-light dark:bg-[#1a1917] text-ink-black dark:text-white"
                >
                  {local}
                </option>
              ))}
            </select>
          </div>

          {/* Botão de Ação / Rodapé */}
          <div className="pt-2">
            <button
              type="submit"
              data-tracking="whatsapp-modal-submit"
              className="w-full py-4 px-6 bg-ink-black dark:bg-white text-paper-light dark:text-ink-black text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-3 hover:opacity-90 active:scale-[0.99] transition-all min-h-[50px] focus-visible:ring-2 focus-visible:ring-amber-500 shadow-xl cursor-pointer"
            >
              <span>Prosseguir para o WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-ink-medium dark:text-gray-400 font-light">
              <Compass className="w-3.5 h-3.5 text-ink-medium" />
              <span>Orçamento direto com William Siqueira em Pinheiros, SP</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WhatsAppModal;
