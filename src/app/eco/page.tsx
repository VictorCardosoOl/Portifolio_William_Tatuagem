'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import './eco.css';
import gsap from 'gsap';
import Lenis from 'lenis';
import { getWhatsAppUrl } from '@/config/data';
import { Instagram, MessageCircle, Mail } from 'lucide-react';
import { SectionRoseAura } from '@/components/SectionRoseAura';
import { RoseMicroDots } from '@/components/RoseMicroDots';

export default function EcoPage() {
  useEffect(() => {
    const mediaQueries = {
      mobile: window.matchMedia('(max-width: 768px)'),
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)'),
    };

    let lenisInstance: Lenis | null = null;
    const onTick = (time: number) => {
      lenisInstance?.raf(time * 1000);
    };

    const prefersReduced = mediaQueries.reducedMotion?.matches ?? false;
    const isMobile = mediaQueries.mobile?.matches ?? false;

    if (prefersReduced || isMobile) {
      document.documentElement.classList.add('fallback-scroll', 'eco-page-html');
    } else {
      document.documentElement.classList.remove('fallback-scroll');
      document.documentElement.classList.add('eco-page-html');
      lenisInstance = new Lenis({ lerp: 0.08, smoothWheel: true });
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const animatedElements = document.querySelectorAll('.anim-el');
      if (animatedElements.length === 0) return;

      gsap.set(animatedElements, { visibility: 'visible' });

      if (!prefersReduced) {
        gsap.fromTo(
          animatedElements,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 1.5,
            delay: 0.3,
            ease: 'elastic.out(1, 0.85)',
          }
        );
      }
    });

    return () => {
      ctx.revert();
      if (lenisInstance) {
        gsap.ticker.remove(onTick);
        lenisInstance.destroy();
      }
      document.documentElement.classList.remove('fallback-scroll', 'eco-page-html');
    };
  }, []);

  return (
    <div className="eco-page-body">
      {/* Ambient Granular Soft-Pink Editorial Aura on outer canvas */}
      <SectionRoseAura side="right" positionClassName="inset-0" opacityClassName="opacity-[0.85]" />

      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <main id="main-content" className="app-container" style={{ margin: '0 auto' }}>
        <div className="h-[2px] w-full rose-gradient-line shrink-0 relative z-20" aria-hidden="true" />

        {/* Hub de Links Estilo Artístico (Tatuador) */}
        <div className="mobile-layout">
          {/* Header Banner com Textos */}
          <div className="mobile-header">
            <div className="mobile-header-bg">
              <img src="/black-work/black-work-01.webp" alt="Tattoo Background" />
            </div>
            <div className="mobile-header-content anim-el">
              <p className="mobile-subtitle">ESTÚDIO DE TATUAGEM</p>
              <h1 className="mobile-title">
                <span>WILLIAM</span>
                <span>TATTOO</span>
              </h1>
            </div>
          </div>

          {/* Foto de Perfil Circular (sobreposta) */}
          <div className="mobile-profile-container anim-el">
            <div className="mobile-profile-pic">
              <img src="/about/direita.webp" alt="William Tatuador" />
            </div>
          </div>

          {/* Conteúdo Abaixo com Aura Rosa Granulada e Ondas Suaves no Rodapé */}
          <div className="mobile-content-area">
            <SectionRoseAura
              side="left"
              flipY={true}
              positionClassName="inset-0"
              opacityClassName="opacity-[0.82]"
            />

            {/* Ondas horizontais rosa granuladas por trás do rodapé do Eco */}
            <div
              className="absolute inset-x-0 bottom-0 h-52 z-0 pointer-events-none select-none overflow-hidden"
              style={{
                maskImage: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.85) 52%, black 100%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.85) 52%, black 100%)',
              }}
              aria-hidden="true"
            >
              <img
                src="/textures/footer-soft-pink-waves.jpg"
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-bottom opacity-90"
              />
            </div>

            {/* Lista de Links em formato pílula */}
            <div className="mobile-links-list relative z-10">
              <Link href="/" className="mobile-list-item anim-el">
                <div className="item-thumb">
                  <img src="/black-work/jaguar.webp" alt="Site Oficial" />
                </div>
                <div className="item-text">SITE OFICIAL / PORTFÓLIO</div>
                <div className="item-number">01</div>
              </Link>
              <a
                href={getWhatsAppUrl(
                  'Olá, William! Vim pelo link da bio e gostaria de consultar a agenda e fazer um orçamento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-list-item anim-el"
                data-tracking="eco-agenda-orcamento"
              >
                <div className="item-thumb">
                  <img src="/about/centro.webp" alt="WhatsApp" />
                </div>
                <div className="item-text">AGENDA / ORÇAMENTO</div>
                <div className="item-number">02</div>
              </a>
              <a
                href="https://instagram.com/wsiqueira"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-list-item anim-el"
                data-tracking="eco-instagram"
              >
                <div className="item-thumb">
                  <img src="/about/esquerda.webp" alt="Instagram" />
                </div>
                <div className="item-text">INSTAGRAM</div>
                <div className="item-number">03</div>
              </a>
            </div>

            {/* Ícones Sociais Circulares */}
            <div className="mobile-social-row anim-el relative z-10">
              <a
                href="https://instagram.com/wsiqueira"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de William Siqueira"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a
                href={getWhatsAppUrl('Olá, William! Gostaria de conversar sobre uma tatuagem.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp de William Siqueira"
              >
                <MessageCircle size={20} strokeWidth={1.5} />
              </a>
              <a href="mailto:willtintamais@gmail.com" aria-label="E-mail de William Siqueira">
                <Mail size={20} strokeWidth={1.5} />
              </a>
            </div>

            {/* Copyright */}
            <footer className="mobile-footer anim-el relative z-10">
              <div className="flex justify-center mb-2.5">
                <RoseMicroDots />
              </div>
              <p>
                &copy; {new Date().getFullYear()} William Tatuagem. Todos os direitos reservados.
              </p>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
