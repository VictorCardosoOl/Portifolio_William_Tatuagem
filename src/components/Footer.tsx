'use client';
/**
 * @component Footer
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 */
import React from 'react';
import { TEXTOS_GERAIS, REDES_SOCIAIS } from '@/config/data';
import { ArrowUpRight, Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import { dispatchAppEvent } from '@/utils/events';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleOpenPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatchAppEvent('open-legal-modal', { tab: 'privacy' });
  };

  const handleOpenTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatchAppEvent('open-legal-modal', { tab: 'terms' });
  };

  const handleOpenWhatsAppModal = (e: React.MouseEvent, contexto: string) => {
    e.preventDefault();
    dispatchAppEvent('open-whatsapp-modal', { contexto });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#EAE8E3] dark:bg-[#141210] border-t border-[#1A1A1A]/10 dark:border-white/10 transition-colors duration-500 overflow-hidden"
      role="contentinfo"
    >
      {/* 1. TOP EDITORIAL BANNER: Clean Architectural Intro */}
      <div className="max-w-screen-3xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-16 md:pt-24 pb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#1A1A1A]/10 dark:border-white/10">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2.5 h-2.5 border border-[#1A1A1A] dark:border-white rounded-full"></div>
            <span className="font-sans text-xs tracking-[0.3em] uppercase font-bold text-[#595959] dark:text-[#a8a29e]">
              {TEXTOS_GERAIS.marca}
            </span>
          </div>
          <p className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#1A1A1A] dark:text-[#fafaf9] font-light leading-[1.05]">
            Permanência & Matéria
          </p>
        </div>

        <div className="text-left md:text-right max-w-sm">
          <p className="font-sans text-xs md:text-sm tracking-wide text-[#52453B] dark:text-[#d6d3d1] leading-relaxed">
            {TEXTOS_GERAIS.rodapeChamada}
          </p>
        </div>
      </div>

      {/* 2. GRID PRINCIPAL: 4 Colunas Estilo Arquitetônico */}
      <div className="max-w-screen-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#1A1A1A]/10 dark:border-white/10">
          {/* COL 1: ATENDIMENTO / SUPORTE */}
          <div className="p-8 md:p-14 lg:p-16 border-b md:border-b-0 md:border-r border-[#1A1A1A]/10 dark:border-white/10 flex flex-col justify-between min-h-auto md:min-h-[320px] hover:bg-[#E8E6E1]/50 dark:hover:bg-[#1c1917]/30 transition-colors duration-500">
            <div>
              <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#595959] dark:text-[#a8a29e] font-bold block mb-4 md:mb-6">
                Suporte & Acompanhamento
              </span>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#52453B] dark:text-[#d6d3d1] font-light">
                {TEXTOS_GERAIS.rodapeTexto}
              </p>
            </div>

            <div className="pt-6 md:pt-8 mt-auto">
              <button
                onClick={(e) => handleOpenWhatsAppModal(e, 'Suporte & Acompanhamento (Rodapé)')}
                type="button"
                data-tracking="cta-footer-especialista"
                aria-label="Falar com o Especialista no WhatsApp"
                className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase font-bold text-[#1A1A1A] dark:text-white group cursor-pointer"
              >
                <span className="border-b border-[#1A1A1A] dark:border-white pb-0.5 group-hover:border-transparent transition-colors">
                  {TEXTOS_GERAIS.rodapeBotao}
                </span>
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* COL 2: LOCATION & CTA AGENDAR VISITA */}
          <div className="p-10 md:p-14 lg:p-16 border-b md:border-b-0 lg:border-r border-[#1A1A1A]/10 dark:border-white/10 flex flex-col justify-between min-h-[320px] group hover:bg-[#E8E6E1]/50 dark:hover:bg-[#1c1917]/30 transition-colors duration-500">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 text-[#52453B] dark:text-[#d6d3d1]">
                <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
                <address className="not-italic font-sans text-base leading-relaxed text-[#1A1A1A] dark:text-[#d6d3d1]">
                  {TEXTOS_GERAIS.endereco.bairro}
                  <br />
                  {TEXTOS_GERAIS.endereco.cidadeEstado}
                  <br />
                  {TEXTOS_GERAIS.endereco.pais}
                </address>
              </div>
            </div>

            <div className="mt-8">
              <button
                onClick={(e) => handleOpenWhatsAppModal(e, 'Agendar Visita (Rodapé)')}
                type="button"
                data-tracking="cta-footer-agendar"
                aria-label="Agendar Visita com William Siqueira no WhatsApp"
                className="flex items-center justify-between group-hover:px-2 transition-all duration-500 w-full cursor-pointer text-left"
              >
                <span className="font-serif italic text-2xl text-[#1A1A1A] dark:text-[#fafaf9]">
                  Agendar Visita
                </span>
                <div className="w-10 h-10 rounded-full border border-[#1A1A1A]/20 dark:border-[#44403c] flex items-center justify-center group-hover:bg-[#1A1A1A] group-hover:text-white dark:group-hover:bg-[#fafaf9] dark:group-hover:text-black transition-all duration-300">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>

          {/* COL 3: SOCIALS */}
          <div className="p-8 md:p-14 lg:p-16 border-b md:border-b-0 border-r-0 md:border-r border-[#1A1A1A]/10 dark:border-white/10 flex flex-col min-h-auto md:min-h-[320px] hover:bg-[#E8E6E1]/50 dark:hover:bg-[#1c1917]/30 transition-colors duration-500">
            <span
              className="font-sans text-xs tracking-[0.25em] uppercase text-[#595959] dark:text-[#a8a29e] font-bold mb-6 md:mb-8"
              id="footer-social-heading"
            >
              Conexões
            </span>
            <ul className="flex flex-col gap-4" aria-labelledby="footer-social-heading">
              {REDES_SOCIAIS.map((social) => (
                <li key={social.nome}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tracking={`footer-social-${social.nome.toLowerCase()}`}
                    className="font-sans text-sm md:text-base text-[#1A1A1A] dark:text-[#fafaf9] flex items-center justify-between group/link py-1"
                    aria-label={`${social.nome} de William Siqueira (abre em nova aba)`}
                  >
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300 font-light flex items-center gap-2">
                      {social.nome === 'Instagram' && <Instagram size={15} aria-hidden="true" />}
                      {social.nome === 'WhatsApp' && <MessageCircle size={15} aria-hidden="true" />}
                      {social.nome === 'E-mail' && <Mail size={15} aria-hidden="true" />}
                      {social.nome}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all text-[#52453B] dark:text-[#a8a29e]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4: FILOSOFIA & IDENTIDADE */}
          <div className="p-8 md:p-14 lg:p-16 flex flex-col justify-between min-h-auto md:min-h-[320px] hover:bg-[#E8E6E1]/50 dark:hover:bg-[#1c1917]/30 transition-colors duration-500">
            <div>
              <span className="font-sans text-xs tracking-[0.25em] uppercase text-[#595959] dark:text-[#a8a29e] font-bold block mb-4 md:mb-6">
                Arquitetura do Corpo
              </span>
              <p className="font-serif italic text-base md:text-lg text-[#52453B] dark:text-[#d6d3d1] font-light leading-relaxed">
                {TEXTOS_GERAIS.citacaoImagem}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-[#1A1A1A]/10 dark:border-white/10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-[#595959] dark:text-[#a8a29e]">
                {TEXTOS_GERAIS.anoEstabelecimento}
              </span>
              <span className="font-sans text-xs text-[#52453B] dark:text-[#d6d3d1] font-medium tracking-wider uppercase">
                São Paulo
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM STRIP: COPYRIGHT & LEGAL */}
      <div className="max-w-screen-3xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#595959] dark:text-[#a8a29e] tracking-wider uppercase">
        <p>
          © {currentYear} {TEXTOS_GERAIS.marca}. Desenvolvido por{' '}
          <a
            href="https://github.com/VictorCardosoOl"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1A1A1A] dark:text-white hover:underline transition-colors normal-case"
          >
            Victor Cardoso
          </a>
        </p>
        <div className="flex items-center gap-6">
          <button
            onClick={handleOpenPrivacy}
            type="button"
            className="hover:text-[#1A1A1A] dark:hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-wider underline sm:no-underline"
          >
            Privacidade
          </button>
          <span>•</span>
          <button
            onClick={handleOpenTerms}
            type="button"
            className="hover:text-[#1A1A1A] dark:hover:text-white transition-colors cursor-pointer text-xs uppercase tracking-wider underline sm:no-underline"
          >
            Termos
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
