'use client';
/**
 * @component Footer
 * @author Victor Cardoso <https://github.com/VictorCardosoOl>
 * @provenance vc_f7d89e2a_cunyha_77440146
 */
import React, { useRef } from 'react';
import { TEXTOS_GERAIS, REDES_SOCIAIS } from '@/config/data';
import { ArrowUpRight, Instagram, Mail, MessageCircle, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { dispatchAppEvent } from '@/utils/events';
import { RoseMicroDots } from './RoseMicroDots';
import { FlipLink } from './ui/FlipLink';
import { Magnetic } from './ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const bannerTitleRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (bannerTitleRef.current) {
          gsap.fromTo(
            bannerTitleRef.current,
            { yPercent: 8 },
            {
              yPercent: -10,
              ease: 'none',
              scrollTrigger: {
                trigger: footerRef.current,
                start: 'top bottom',
                end: 'bottom bottom',
                scrub: 1.5,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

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
      ref={footerRef}
      className="relative w-full bg-[#F4F3F0] border-t border-[#0B0B0C]/10 overflow-hidden"
      role="contentinfo"
    >
      {/* FULL-BLEED GRANULAR SOFT-PINK HORIZON WAVES BEHIND FOOTER */}
      <div
        className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <img
          src="/textures/footer-soft-pink-waves.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #F4F3F0 0%, rgba(244, 243, 240, 0.80) 26%, rgba(244, 243, 240, 0.22) 68%, rgba(244, 243, 240, 0.04) 100%)',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* 1. TOP EDITORIAL BANNER WITH INVERSE PARALLAX */}
        <div className="max-w-screen-3xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-16 md:pt-24 pb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-[#0B0B0C]/10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <RoseMicroDots />
              <span className="font-mono text-xs tracking-[0.16em] uppercase font-medium text-[#55555E]">
                {TEXTOS_GERAIS.marca}
              </span>
            </div>
            <p
              ref={bannerTitleRef}
              className="font-serif italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#0B0B0C] font-light leading-[1.05] will-change-transform"
            >
              Permanência &amp; Matéria
            </p>
          </div>

          <div className="text-left md:text-right max-w-sm">
            <p className="font-sans text-xs md:text-sm tracking-wide text-[#222226] leading-relaxed">
              {TEXTOS_GERAIS.rodapeChamada}
            </p>
          </div>
        </div>

        {/* 2. GRID PRINCIPAL: 4 Colunas Estilo Arquitetônico */}
        <div className="max-w-screen-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#0B0B0C]/10">
            {/* COL 1: ATENDIMENTO / SUPORTE */}
            <div className="p-8 md:p-14 lg:p-16 border-b md:border-b-0 md:border-r border-[#0B0B0C]/10 flex flex-col justify-between min-h-auto md:min-h-[320px] hover:bg-white/35 transition-colors duration-500">
              <div>
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#55555E] font-medium block mb-4 md:mb-6">
                  Suporte &amp; Acompanhamento
                </span>
                <p className="font-sans text-sm md:text-base leading-relaxed text-[#222226] font-normal">
                  {TEXTOS_GERAIS.rodapeTexto}
                </p>
              </div>

              <div className="pt-6 md:pt-8 mt-auto">
                <Magnetic strength={0.22}>
                  <button
                    onClick={(e) => handleOpenWhatsAppModal(e, 'Suporte & Acompanhamento (Rodapé)')}
                    type="button"
                    data-tracking="cta-footer-especialista"
                    aria-label="Falar com o Especialista no WhatsApp"
                    className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase font-bold text-[#0B0B0C] group cursor-pointer px-4 py-2.5 -ml-4 rounded-full hover:bg-white/70 transition-all duration-300"
                  >
                    <span className="border-b border-[#0B0B0C] pb-0.5 group-hover:border-transparent transition-colors">
                      {TEXTOS_GERAIS.rodapeBotao}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>
              </div>
            </div>

            {/* COL 2: LOCATION & CTA AGENDAR VISITA */}
            <div className="p-10 md:p-14 lg:p-16 border-b md:border-b-0 lg:border-r border-[#0B0B0C]/10 flex flex-col justify-between min-h-[320px] group hover:bg-white/35 transition-colors duration-500">
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3 text-[#222226]">
                  <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
                  <address className="not-italic font-sans text-base leading-relaxed text-[#0B0B0C]">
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
                  <span className="font-serif italic text-2xl text-[#0B0B0C]">
                    Agendar Visita
                  </span>
                  <Magnetic strength={0.3}>
                    <div className="w-10 h-10 rounded-full border border-[#0B0B0C]/20 bg-white/75 flex items-center justify-center group-hover:bg-[#0B0B0C] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight
                        size={18}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </Magnetic>
                </button>
              </div>
            </div>

            {/* COL 3: SOCIALS WITH FLIPLINK & MAGNETIC */}
            <div className="p-8 md:p-14 lg:p-16 border-b md:border-b-0 border-r-0 md:border-r border-[#0B0B0C]/10 flex flex-col min-h-auto md:min-h-[320px] hover:bg-white/35 transition-colors duration-500">
              <span
                className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#55555E] font-medium mb-6 md:mb-8"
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
                      className="font-sans text-sm md:text-base text-[#0B0B0C] flex items-center justify-between group/link py-1"
                      aria-label={`${social.nome} de William Siqueira (abre em nova aba)`}
                    >
                      <span className="font-normal flex items-center gap-2.5">
                        {social.nome === 'Instagram' && <Instagram size={15} aria-hidden="true" />}
                        {social.nome === 'WhatsApp' && <MessageCircle size={15} aria-hidden="true" />}
                        {social.nome === 'E-mail' && <Mail size={15} aria-hidden="true" />}
                        <FlipLink>{social.nome}</FlipLink>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all text-[#0B0B0C]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* COL 4: FILOSOFIA & IDENTIDADE */}
            <div className="p-8 md:p-14 lg:p-16 flex flex-col justify-between min-h-auto md:min-h-[320px] hover:bg-white/35 transition-colors duration-500">
              <div>
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#55555E] font-medium block mb-4 md:mb-6">
                  Arquitetura do Corpo
                </span>
                <p className="font-serif italic text-base md:text-lg text-[#222226] font-normal leading-relaxed">
                  {TEXTOS_GERAIS.citacaoImagem}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#0B0B0C]/15 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#222226] tabular-nums">
                  {TEXTOS_GERAIS.anoEstabelecimento}
                </span>
                <span className="font-mono text-xs text-[#222226] font-medium tracking-[0.16em] uppercase">
                  São Paulo
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM STRIP: COPYRIGHT & LEGAL */}
        <div className="max-w-screen-3xl mx-auto px-6 sm:pl-20 sm:pr-24 md:pl-24 md:pr-28 lg:pl-24 lg:pr-28 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#0B0B0C]/85 tracking-[0.12em] uppercase">
          <p>
            © {currentYear} {TEXTOS_GERAIS.marca}. Desenvolvido por{' '}
            <a
              href="https://github.com/VictorCardosoOl"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B0B0C] hover:underline transition-colors normal-case"
            >
              Victor Cardoso
            </a>
          </p>
          <div className="flex items-center gap-6">
            <button
              onClick={handleOpenPrivacy}
              type="button"
              className="hover:text-[#0B0B0C] transition-colors cursor-pointer text-xs uppercase tracking-[0.12em] underline sm:no-underline min-h-[44px] inline-flex items-center"
            >
              Privacidade
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={handleOpenTerms}
              type="button"
              className="hover:text-[#0B0B0C] transition-colors cursor-pointer text-xs uppercase tracking-[0.12em] underline sm:no-underline min-h-[44px] inline-flex items-center"
            >
              Termos
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
