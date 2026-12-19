'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useScroll } from '@/context/ScrollContext';
import { usePageTransition } from './PageTransition';
import { TEXTOS_GERAIS } from '@/config/data';
import { useSmartScroll } from '@/hooks/useSmartScroll';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { Magnetic } from './ui/Magnetic';
import { FlipLink } from './ui/FlipLink';
import { EASE_CINEMATIC, EASE_EDITORIAL } from '@/utils/motionTokens';

interface MenuItem {
  label: string;
  link: string;
  ariaLabel?: string;
}

interface SocialItem {
  label: string;
  link: string;
}

interface StaggeredMenuProps {
  items: MenuItem[];
  socialItems?: SocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  position?: 'left' | 'right';
  colors?: string[];
  accentColor?: string;
  isFixed?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  closeOnClickAway?: boolean;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items,
  socialItems,
  displaySocials = true,
  displayItemNumbering = true,
  position = 'right',
  colors = ['#F0B6CA', '#F9DCE6'],
  accentColor = '#DF86A7',
  onMenuOpen,
  onMenuClose,
  closeOnClickAway = true,
}) => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const isVisible = useSmartScroll({ open });
  const { stopScroll, startScroll } = useScroll();
  const { navigateToSection } = usePageTransition();

  useFocusTrap(panelRef, open);

  const openMenu = useCallback(() => {
    setOpen(true);
    stopScroll();
    onMenuOpen?.();
  }, [stopScroll, onMenuOpen]);

  const closeMenu = useCallback(() => {
    setOpen(false);
    startScroll();
    onMenuClose?.();
  }, [startScroll, onMenuClose]);

  const toggleMenu = useCallback(() => {
    if (open) closeMenu();
    else openMenu();
  }, [open, openMenu, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, closeMenu]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    if (link.startsWith('#')) {
      e.preventDefault();
      closeMenu();
      navigateToSection(link);
    } else {
      closeMenu();
    }
  };

  const isLeft = position === 'left';
  const offscreenX = isLeft ? '-100%' : '100%';

  return (
    <div
      className="fixed inset-0 z-[90] pointer-events-none"
      style={accentColor ? ({ '--sm-accent': accentColor } as React.CSSProperties) : undefined}
      data-position={position}
      data-open={open ? 'true' : 'false'}
    >
      {/* SMART SCROLL-AWARE HEADER */}
      <motion.header
        aria-label="Cabeçalho de navegação"
        data-testid="smart-navbar"
        initial={false}
        animate={{ y: isVisible ? '0%' : '-100%' }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        className="fixed top-0 left-0 right-0 z-[95] flex items-center justify-between px-6 py-5 md:px-12 md:py-6 pointer-events-none"
      >
        <Magnetic strength={0.22} className="pointer-events-auto">
          <button
            type="button"
            className="px-4 py-2 rounded-full bg-white/80 backdrop-blur-xl border border-[#0B0B0C]/10 text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer min-h-[44px] flex items-center"
            aria-label="Voltar ao topo da página"
            onClick={() => {
              if (open) closeMenu();
              navigateToSection('#home');
            }}
          >
            <span className="font-serif text-xl md:text-2xl tracking-widest uppercase select-none font-bold leading-none">
              {TEXTOS_GERAIS.marca.split(' ')[0].replace(/\.$/, '')}.S
            </span>
          </button>
        </Magnetic>

        <Magnetic strength={0.25} className="pointer-events-auto">
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="staggered-menu-panel"
            data-testid="navbar-menu-toggle"
            className="group inline-flex items-center gap-3 pl-5 pr-2 py-1.5 min-h-[44px] rounded-full bg-white/85 backdrop-blur-xl border border-[#0B0B0C]/15 text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 cursor-pointer shadow-[0_6px_24px_-12px_rgba(11,11,12,0.18)]"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold select-none">
              {open ? 'Fechar' : 'Menu'}
            </span>
            <span
              className="w-8 h-8 rounded-full bg-[#0B0B0C] text-white group-hover:bg-white group-hover:text-[#0B0B0C] flex items-center justify-center transition-colors duration-500"
              aria-hidden="true"
            >
              <motion.span
                animate={{ rotate: open ? 90 : 0 }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className="flex items-center justify-center"
              >
                {open ? <X size={15} strokeWidth={1.75} /> : <Menu size={15} strokeWidth={1.75} />}
              </motion.span>
            </span>
          </button>
        </Magnetic>
      </motion.header>

      {/* TWO-LAYER STAGGERED DRAWER */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.5, ease: EASE_EDITORIAL } }}
              exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeInOut' } }}
              onClick={() => {
                if (closeOnClickAway) closeMenu();
              }}
              className="fixed inset-0 z-[91] bg-[#0B0B0C]/40 backdrop-blur-sm pointer-events-auto"
              aria-hidden="true"
            />

            {/* Layer 1: Decorative Rear Drag Panel (Soft Rose) */}
            <motion.div
              key="menu-prelayer"
              aria-hidden="true"
              initial={{ x: offscreenX }}
              animate={{
                x: '0%',
                transition: { duration: 0.6, ease: EASE_CINEMATIC },
              }}
              exit={{
                x: offscreenX,
                transition: { duration: 0.45, delay: 0.08, ease: EASE_CINEMATIC },
              }}
              style={{ backgroundColor: colors[0] || '#F0B6CA' }}
              className={`fixed top-0 bottom-0 ${isLeft ? 'left-0' : 'right-0'} w-full sm:w-[clamp(340px,46vw,600px)] z-[92] pointer-events-none will-change-transform`}
            />

            {/* Layer 2: Main Editorial Drawer Panel (0.1s staggered behind Layer 1) */}
            <motion.aside
              key="menu-main-panel"
              id="staggered-menu-panel"
              ref={panelRef}
              data-lenis-prevent
              initial={{ x: offscreenX }}
              animate={{
                x: '0%',
                transition: { duration: 0.6, delay: 0.1, ease: EASE_CINEMATIC },
              }}
              exit={{
                x: offscreenX,
                transition: { duration: 0.4, ease: EASE_CINEMATIC },
              }}
              className={`fixed top-0 bottom-0 ${isLeft ? 'left-0 border-r' : 'right-0 border-l'} w-full sm:w-[clamp(340px,46vw,600px)] h-[100dvh] bg-[#F4F3F0] border-[#0B0B0C]/10 z-[93] pointer-events-auto flex flex-col justify-between px-8 sm:px-12 pt-28 pb-10 overflow-y-auto overscroll-contain will-change-transform`}
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line" aria-hidden="true" />

              <nav aria-label="Navegação principal" className="my-auto">
                <ul className="flex flex-col gap-1.5 md:gap-2.5" role="list">
                  {items.map((menuItem, index) => (
                    <li key={menuItem.label + index} className="overflow-hidden px-2 -mx-2 py-1">
                      <motion.div
                        initial={{ y: '100%' }}
                        animate={{
                          y: '0%',
                          transition: {
                            duration: 0.8,
                            delay: 0.3 + index * 0.08,
                            ease: EASE_EDITORIAL,
                          },
                        }}
                        exit={{
                          y: '100%',
                          transition: { duration: 0.28, ease: 'easeIn' },
                        }}
                      >
                        <a
                          href={menuItem.link}
                          aria-label={menuItem.ariaLabel}
                          data-tracking={`menu-principal-${menuItem.label.toLowerCase()}`}
                          onClick={(e) => handleLinkClick(e, menuItem.link)}
                          className="group relative inline-flex items-baseline gap-4 py-1 text-[#0B0B0C]/65 hover:text-[#0B0B0C] focus-visible:!outline-none focus-visible:text-[#0B0B0C] focus-visible:pl-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-8 md:hover:pl-12 cursor-pointer"
                        >
                          {displayItemNumbering && (
                            <span className="font-mono text-[11px] tracking-[0.16em] text-[#DF86A7] font-semibold tabular-nums opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          )}
                          <span className="font-serif italic font-light uppercase tracking-tight leading-[1.05] text-[clamp(2rem,5.5vh,4.2rem)]">
                            {menuItem.label}
                          </span>
                        </a>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>

              {displaySocials && socialItems && socialItems.length > 0 && (
                <div className="pt-6 border-t border-[#0B0B0C]/10 flex flex-col gap-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase font-medium text-[#55555E]">
                    Redes Sociais
                  </span>
                  <ul className="flex flex-wrap items-center gap-6" role="list">
                    {socialItems.map((socialItem, index) => (
                      <li key={socialItem.label + index}>
                        <Magnetic strength={0.2}>
                          <FlipLink
                            href={socialItem.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            dataTracking={`menu-social-${socialItem.label.toLowerCase()}`}
                            className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#0B0B0C] hover:text-[#DF86A7] transition-colors"
                          >
                            {socialItem.label}
                          </FlipLink>
                        </Magnetic>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
