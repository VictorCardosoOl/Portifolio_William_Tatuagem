'use client';

import { useEffect } from 'react';

/**
 * @file DevConsoleSignature.tsx
 * @author Victor Cardoso <github.com/VictorCardosoOl>
 * @copyright (c) 2026 Victor Cardoso. Todos os direitos reservados.
 * @fingerprint vc_f7d89e2a_cunyha_77440146
 */

export default function DevConsoleSignature() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ((window as any).__VC_SIGNATURE_PRINTED__) return;
    (window as any).__VC_SIGNATURE_PRINTED__ = true;

    Object.defineProperty(window, '__AUTHOR_FINGERPRINT__', {
      value: Object.freeze({
        author: 'Victor Cardoso',
        github: 'https://github.com/VictorCardosoOl',
        linkedin: 'https://linkedin.com/in/victorccunha',
        whatsapp: '+55 (11) 97744-0146',
        project: 'William Siqueira Tattoo Portfolio',
        signatureHash: 'vc_f7d89e2a_cunyha_77440146',
        concept: 'Bandeira do Brasil Autoral - BRASIL | ARTE',
        builtWith: ['Next.js 16', 'React 18', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis'],
      }),
      writable: false,
      configurable: false,
    });

    const blue =
      'color: #1a36b0; font-family: monospace; font-size: 11px; font-weight: 900; line-height: 1.15;';
    const black =
      'color: #050505; background: #050505; font-family: monospace; font-size: 11px; font-weight: 900; line-height: 1.15;';

    // 1. Bandeira do Brasil: Losango horizontal largo com círculo central perfeitamente redondo
    console.log(
      '%c                                  ███████                                 ',
      blue
    );
    console.log(
      '%c                            ███████████████████                           ',
      blue
    );
    console.log(
      '%c                      ███████████████████████████████                     ',
      blue
    );
    console.log(
      '%c               █████████████████%c░░░░░░░░░░░%c█████████████████              ',
      blue,
      black,
      blue
    );
    console.log(
      '%c         ████████████████████%c░░░░░░░░░░░░░░░░░%c████████████████████        ',
      blue,
      black,
      blue
    );
    console.log(
      '%c   █████████████████████████%c░░░░░░░░░░░░░░░░░░░%c█████████████████████████  ',
      blue,
      black,
      blue
    );
    console.log(
      '%c   █████████████████████████%c░░░░░░░░░░░░░░░░░░░%c█████████████████████████  ',
      blue,
      black,
      blue
    );
    console.log(
      '%c         ████████████████████%c░░░░░░░░░░░░░░░░░%c████████████████████        ',
      blue,
      black,
      blue
    );
    console.log(
      '%c               █████████████████%c░░░░░░░░░░░%c█████████████████              ',
      blue,
      black,
      blue
    );
    console.log(
      '%c                      ███████████████████████████████                     ',
      blue
    );
    console.log(
      '%c                            ███████████████████                           ',
      blue
    );
    console.log(
      '%c                                  ███████                                 ',
      blue
    );

    // 2. "BRASIL   ████   ARTE": Espaçamento amplo com barra grossa e sólida
    const bigTextLines = [
      '  ██████╗ ██████╗  █████╗ ███████╗██╗██╗       ████    █████╗ ██████╗ ████████╗███████╗',
      '  ██╔══██╗██╔══██╗██╔══██╗██╔════╝██║██║       ████   ██╔══██╗██╔══██╗╚══██╔══╝██╔════╝',
      '  ██████╔╝██████╔╝███████║███████╗██║██║       ████   ███████║██████╔╝   ██║   █████╗  ',
      '  ██╔══██╗██╔══██╗██╔══██║╚════██║██║██║       ████   ██╔══██║██╔══██╗   ██║   ██╔══╝  ',
      '  ██████╔╝██║  ██║██║  ██║███████║██║███████╗  ████   ██║  ██║██║  ██║   ██║   ███████╗',
      '  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝╚══════╝  ████   ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚══════╝',
    ];

    const bigFontStyle =
      'color: #1a36b0; font-family: monospace; font-size: 11px; font-weight: 900; line-height: 1.2; text-shadow: 0 0 2px rgba(26,54,176,0.35);';
    bigTextLines.forEach((line) => console.log(`%c${line}`, bigFontStyle));

    // 3. Painel do desenvolvedor com visual escuro refinado
    const headerBanner =
      'background: #090d1a; color: #4378ff; padding: 4px 10px; font-size: 12px; font-weight: 800; font-family: monospace; border-left: 3px solid #1a36b0; border-radius: 2px; margin-top: 6px;';
    const quoteStyle =
      'color: #4b556b; font-style: italic; font-family: monospace; font-size: 10px; margin: 3px 0;';
    const labelStyle =
      'background: #0d1222; color: #7f95c9; padding: 1px 6px; border-radius: 3px; font-weight: bold; font-family: monospace; font-size: 10px; border: 1px solid #1a2238;';
    const valueStyle =
      'color: #f1f4fa; font-weight: 700; font-family: monospace; font-size: 11px; margin-left: 8px;';
    const linkStyle =
      'color: #5b8aff; font-family: monospace; font-size: 11px; text-decoration: underline; margin-left: 8px;';
    const dividerStyle = 'color: #171e33; font-family: monospace; font-weight: bold;';

    console.log('%c👁️ BRASIL █ ARTE  ──  ARQUITETURA & CÓDIGO', headerBanner);
    console.log('%c"Da agulha à tela, do pixel à arquitetura."', quoteStyle);
    console.log(
      '%c───────────────────────────────────────────────────────────────────',
      dividerStyle
    );
    console.log('%cAUTOR%cVictor Cardoso', labelStyle, valueStyle);
    console.log('%cGITHUB%chttps://github.com/VictorCardosoOl', labelStyle, linkStyle);
    console.log('%cLINKEDIN%chttps://linkedin.com/in/victorccunha', labelStyle, linkStyle);
    console.log(
      '%cWHATSAPP%c+55 (11) 97744-0146',
      labelStyle,
      'color: #4378ff; font-weight: 700; font-family: monospace; font-size: 11px; margin-left: 8px;'
    );
    console.log(
      '%cSTACK%cNext.js 16 (Turbopack) • React 18 • TypeScript • Tailwind CSS • GSAP',
      labelStyle,
      'color: #7f95c9; font-family: monospace; font-size: 11px; margin-left: 8px;'
    );
    console.log(
      '%cAUTH%cvc_f7d89e2a_cunyha_77440146',
      labelStyle,
      'color: #3b455f; font-family: monospace; font-size: 10px; margin-left: 8px;'
    );
    console.log(
      '%c───────────────────────────────────────────────────────────────────',
      dividerStyle
    );
  }, []);

  return null;
}
