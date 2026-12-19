'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { X, Compass, Check, ArrowRight } from 'lucide-react';
import { getWhatsAppUrl, TEXTOS_GERAIS } from '@/config/data';
import { subscribeAppEvent } from '@/utils/events';
import { formatSanitizedTattooSize } from '@/utils/roseTheme';
import { RoseMicroDots } from './RoseMicroDots';
import { ContentModal } from './ui/ContentModal';
import { Magnetic } from './ui/Magnetic';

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
            className={`${paddingClass} text-xs font-bold uppercase tracking-wider border rounded-full transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer min-h-[40px] ${
              isSelected
                ? 'bg-[#0B0B0C] text-white border-[#0B0B0C]'
                : 'bg-white border-[#0B0B0C]/15 text-[#55555E] hover:text-[#0B0B0C] hover:border-[#0B0B0C]/30'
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

  const isModalOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalOpen;

  const handleClose = useCallback(() => {
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalOpen(false);
    }
  }, [controlledOnClose]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tamanhoTexto = formatSanitizedTattooSize(tamanhoCm, semIdeiaTamanho);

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
    <ContentModal
      isOpen={isModalOpen}
      onClose={handleClose}
      ariaLabelledBy="whatsapp-modal-title"
      maxWidthClassName="max-w-2xl"
    >
      {/* Top Accent Strip (2px Soft-Pink Gradient) */}
      <div className="h-[2px] w-full rose-gradient-line shrink-0" />

      {/* Header Editorial */}
      <div className="flex items-start justify-between px-6 pt-6 pb-5 md:px-10 md:pt-8 md:pb-6 border-b border-[#0B0B0C]/10 shrink-0 bg-white">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <RoseMicroDots />
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase font-medium text-[#55555E]">
              {TEXTOS_GERAIS.marca} · Atendimento Exclusivo
            </span>
          </div>
          <h2
            id="whatsapp-modal-title"
            className="font-serif italic text-3xl sm:text-4xl font-light text-[#0B0B0C] leading-[1.05]"
          >
            Consulta de Projeto
          </h2>
          <p className="font-sans text-xs text-[#55555E] mt-1 font-normal tracking-wide">
            Responda estas breves perguntas para direcionarmos seu orçamento com precisão no
            WhatsApp.
          </p>
        </div>

        <Magnetic strength={0.28}>
          <button
            onClick={handleClose}
            type="button"
            className="group w-11 h-11 rounded-full hover:bg-[#0B0B0C]/5 transition-colors text-[#0B0B0C] flex items-center justify-center cursor-pointer"
            aria-label="Fechar formulário"
          >
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" strokeWidth={1.5} />
          </button>
        </Magnetic>
      </div>

      {/* Formulário com Inputs de Sublinhado Progressivo */}
      <form
        onSubmit={handleSubmit}
        className="px-6 py-6 md:px-10 md:py-8 space-y-7 text-sm font-sans"
      >
        {/* Card Pergunta 1: Tamanho */}
        <div className="p-4 sm:p-5 bg-white border border-[#0B0B0C]/10 rounded-lg space-y-3 group/field">
          <div className="flex items-center justify-between">
            <label
              htmlFor="tattoo-size-cm"
              className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#55555E] group-focus-within/field:text-[#0B0B0C] transition-colors flex items-center gap-2"
            >
              <span className="font-mono text-[#55555E] font-medium tabular-nums">01.</span>
              Qual o tamanho aproximado da tatuagem?
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            {/* Progressive Underline Input */}
            <div className="sm:col-span-5 relative group/input">
              <input
                id="tattoo-size-cm"
                type="number"
                min="1"
                max="120"
                placeholder="Ex: 15"
                value={tamanhoCm}
                disabled={semIdeiaTamanho}
                onChange={(e) => setTamanhoCm(e.target.value)}
                className="peer w-full bg-transparent border-0 border-b border-[#0B0B0C]/20 px-1 py-2.5 pr-10 text-sm text-[#0B0B0C] placeholder:text-[#55555E]/70 focus:outline-none transition-colors disabled:opacity-40 disabled:cursor-not-allowed font-medium"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-0 peer-focus:w-full bg-[#0B0B0C] transition-all duration-500 ease-out"
              />
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-mono font-medium text-[#55555E]"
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
                className={`w-full py-2.5 px-4 border rounded-full text-xs flex items-center justify-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer font-medium ${
                  semIdeiaTamanho
                    ? 'bg-[#0B0B0C] text-white border-[#0B0B0C]'
                    : 'border-dashed border-[#0B0B0C]/25 text-[#55555E] hover:border-[#0B0B0C] hover:text-[#0B0B0C]'
                }`}
              >
                <div
                  className={`w-3.5 h-3.5 rounded-sm border flex items-center justify-center transition-colors ${
                    semIdeiaTamanho
                      ? 'border-transparent bg-white text-[#0B0B0C]'
                      : 'border-[#55555E]'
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
        <div className="p-4 sm:p-5 bg-white border border-[#0B0B0C]/10 rounded-lg space-y-3.5 group/field">
          <span
            id="label-tem-estilo"
            className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0C]"
          >
            <span className="font-mono text-[#55555E] font-medium tabular-nums">02.</span> Tem um
            estilo de tatuagem em mente?
          </span>

          <BinaryToggleGroup
            labelId="label-tem-estilo"
            value={temEstilo}
            onChange={setTemEstilo}
          />

          {temEstilo === 'sim' && (
            <div className="mt-3 pt-3 border-t border-[#0B0B0C]/10">
              <label
                htmlFor="tattoo-style-select"
                className="text-[10px] uppercase tracking-wider font-bold text-[#55555E] group-focus-within/field:text-[#0B0B0C] transition-colors block mb-1.5"
              >
                Selecione o estilo autoral desejado:
              </label>
              <div className="relative">
                <select
                  id="tattoo-style-select"
                  value={estiloSelecionado}
                  onChange={(e) => setEstiloSelecionado(e.target.value)}
                  className="peer w-full bg-transparent border-0 border-b border-[#0B0B0C]/20 px-1 py-2.5 text-sm text-[#0B0B0C] focus:outline-none transition-colors cursor-pointer"
                >
                  {ESTILOS_DISPONIVEIS.map((estilo) => (
                    <option key={estilo} value={estilo} className="bg-white text-[#0B0B0C]">
                      {estilo}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-0 peer-focus:w-full bg-[#0B0B0C] transition-all duration-500 ease-out"
                />
              </div>
            </div>
          )}
        </div>

        {/* Card Perguntas 3 & 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 bg-white border border-[#0B0B0C]/10 rounded-lg space-y-3">
            <span
              id="label-primeira-tattoo"
              className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0C]"
            >
              <span className="font-mono text-[#55555E] font-medium tabular-nums">03.</span>{' '}
              Primeira tatuagem?
            </span>
            <BinaryToggleGroup
              labelId="label-primeira-tattoo"
              value={primeiraTatuagem}
              onChange={setPrimeiraTatuagem}
              compact
            />
          </div>

          <div className="p-4 sm:p-5 bg-white border border-[#0B0B0C]/10 rounded-lg space-y-3">
            <span
              id="label-aceita-sugestoes"
              className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0C]"
            >
              <span className="font-mono text-[#55555E] font-medium tabular-nums">04.</span>{' '}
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
        <div className="p-4 sm:p-5 bg-white border border-[#0B0B0C]/10 rounded-lg space-y-2.5 group/field">
          <label
            htmlFor="tattoo-body-placement"
            className="block text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#55555E] group-focus-within/field:text-[#0B0B0C] transition-colors"
          >
            <span className="font-mono text-[#55555E] font-medium tabular-nums">05.</span> Qual
            parte do corpo pretende tatuar?
          </label>
          <div className="relative">
            <select
              id="tattoo-body-placement"
              value={localCorpo}
              onChange={(e) => setLocalCorpo(e.target.value)}
              className="peer w-full bg-transparent border-0 border-b border-[#0B0B0C]/20 px-1 py-2.5 text-sm text-[#0B0B0C] focus:outline-none transition-colors cursor-pointer"
            >
              {LOCAIS_CORPO.map((local) => (
                <option key={local} value={local} className="bg-white text-[#0B0B0C]">
                  {local}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 bottom-0 h-[2px] w-0 peer-focus:w-full bg-[#0B0B0C] transition-all duration-500 ease-out"
            />
          </div>
        </div>

        {/* Botão de Ação */}
        <div className="pt-2">
          <Magnetic strength={0.18} className="w-full">
            <button
              type="submit"
              data-tracking="whatsapp-modal-submit"
              className="group w-full py-4 px-7 bg-[#0B0B0C] text-white rounded-full text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-3 hover:bg-[#222226] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 min-h-[50px] cursor-pointer"
            >
              <span>Prosseguir para o WhatsApp</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Magnetic>
          <div className="flex items-center justify-center gap-2 mt-3 text-[11px] text-[#55555E] font-normal">
            <Compass className="w-3.5 h-3.5 text-[#55555E]" />
            <span>Orçamento direto com William Siqueira em Pinheiros, SP</span>
          </div>
        </div>
      </form>
    </ContentModal>
  );
};

export default WhatsAppModal;
