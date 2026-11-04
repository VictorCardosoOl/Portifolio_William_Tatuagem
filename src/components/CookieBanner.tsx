'use client';

import React, { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';
import Script from 'next/script';
import { dispatchAppEvent } from '@/utils/events';

const VALID_GA_ID_REGEX = /^(G|AW|DC|GT)-[A-Z0-9]+$/i;

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('ws_cookie_consent');
      if (!consent) {
        const timer = setTimeout(() => {
          setIsVisible(true);
          dispatchAppEvent('cookie-banner-visibility', { visible: true });
        }, 1500);
        return () => clearTimeout(timer);
      }
      if (consent === 'accepted') {
        setHasConsent(true);
      }
    } catch {
      // Storage indisponível (navegação restrita/privada)
    }
  }, []);

  const persistConsent = (status: 'accepted' | 'declined') => {
    try {
      localStorage.setItem('ws_cookie_consent', status);
    } catch {
      // Ignora erro de escrita caso storage esteja bloqueado
    }
    setHasConsent(status === 'accepted');
    setIsVisible(false);
    dispatchAppEvent('cookie-banner-visibility', { visible: false });
  };

  const handleOpenPrivacy = () => {
    dispatchAppEvent('open-legal-modal', { tab: 'privacy' });
  };

  const rawGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? '';
  const sanitizedGaId = VALID_GA_ID_REGEX.test(rawGaId) ? rawGaId : null;

  return (
    <>
      {hasConsent && sanitizedGaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${sanitizedGaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${sanitizedGaId}', {
                page_path: window.location.pathname,
                anonymize_ip: true
              });
            `}
          </Script>
        </>
      )}

      {isVisible && (
        <div
          className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[70] bg-paper-light/95 dark:bg-[#141414]/95 backdrop-blur-md border border-ink-black/10 dark:border-white/10 p-5 rounded-none shadow-2xl transition-all duration-500 animate-fadeIn"
          role="region"
          aria-label="Consentimento de Cookies e Privacidade"
        >
          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-full bg-ink-black/5 dark:bg-white/5 text-ink-black dark:text-white shrink-0 mt-0.5">
              <Cookie className="w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="flex-1 text-xs font-sans leading-relaxed text-ink-medium dark:text-gray-300">
              <p className="font-semibold text-ink-black dark:text-white mb-1">
                Privacidade & Experiência
              </p>
              <p>
                Utilizamos cookies analíticos opcionais para entender a navegação e aprimorar a
                apresentação das artes autorais. Você tem controle total.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={handleOpenPrivacy}
                  type="button"
                  className="underline hover:text-ink-black dark:hover:text-white transition-colors text-[11px] min-h-[44px] flex items-center cursor-pointer"
                >
                  Saiba mais (LGPD)
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => persistConsent('accepted')}
                  type="button"
                  className="px-4 py-2 bg-ink-black dark:bg-white text-paper-light dark:text-ink-black text-[11px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity min-h-[44px] min-w-[80px] cursor-pointer"
                >
                  Aceitar
                </button>
                <button
                  onClick={() => persistConsent('declined')}
                  type="button"
                  className="px-4 py-2 border border-ink-black/20 dark:border-white/20 text-ink-black dark:text-white text-[11px] font-bold uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 transition-colors min-h-[44px] min-w-[80px] cursor-pointer"
                >
                  Recusar
                </button>
              </div>
            </div>

            <button
              onClick={() => persistConsent('declined')}
              type="button"
              className="text-ink-medium hover:text-ink-black dark:hover:text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Fechar banner de cookies"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieBanner;
