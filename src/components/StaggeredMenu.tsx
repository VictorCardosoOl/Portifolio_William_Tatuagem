'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { useScroll } from '@/context/ScrollContext';
import { TEXTOS_GERAIS } from '@/config/data';
import { useSmartScroll } from '@/hooks/useSmartScroll';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { getMenuOffscreenOffset } from '@/utils/roseTheme';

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

function getPanelElements(panel: HTMLElement) {
  return {
    itemEls: Array.from(panel.querySelectorAll('.sm-panel-itemLabel')),
    numberEls: Array.from(panel.querySelectorAll('.sm-panel-list[data-numbering] .sm-panel-item')),
    socialTitle: panel.querySelector('.sm-socials-title'),
    socialLinks: Array.from(panel.querySelectorAll('.sm-socials-link')),
  };
}

function resetPanelElements(panel: HTMLElement) {
  const { itemEls, numberEls, socialTitle, socialLinks } = getPanelElements(panel);
  if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
  if (numberEls.length) gsap.set(numberEls, { '--sm-num-opacity': 0 });
  if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
  if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items,
  socialItems,
  displaySocials = true,
  displayItemNumbering = true,
  position = 'right',
  colors = ['#1a1a1a', '#333333', '#4d4d4d', '#666666'],
  accentColor = '#cccccc',
  isFixed = true,
  onMenuOpen,
  onMenuClose,
  closeOnClickAway = true,
}) => {
  const [open, setOpen] = useState(false);

  const panelRef = useRef<HTMLElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerElsRef = useRef<Element[]>([]);
  const plusHRef = useRef<HTMLSpanElement>(null);
  const plusVRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const textInnerRef = useRef<HTMLSpanElement>(null);
  const textWrapRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const [textLines, setTextLines] = useState(['Menu', 'Fechar']);

  const isVisible = useSmartScroll({ open });
  useFocusTrap(panelRef, open);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const busyRef = useRef(false);

  const { stopScroll, startScroll } = useScroll();

  useEffect(() => {
    const panel = panelRef.current;
    const preContainer = preLayersRef.current;
    const plusH = plusHRef.current;
    const plusV = plusVRef.current;
    const icon = iconRef.current;
    const textInner = textInnerRef.current;
    if (!panel || !plusH || !plusV || !icon || !textInner) return;

    const preLayers = preContainer ? Array.from(preContainer.querySelectorAll('.sm-prelayer')) : [];
    preLayerElsRef.current = preLayers;

    const offscreen = getMenuOffscreenOffset(position);
    gsap.set([panel, ...preLayers], {
      xPercent: offscreen,
      visibility: 'hidden',
    });
    gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
    gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
    gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
    gsap.set(textInner, { yPercent: 0 });
  }, [position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();
    closeTweenRef.current = null;

    const { itemEls, numberEls, socialTitle, socialLinks } = getPanelElements(panel);
    const offscreen = getMenuOffscreenOffset(position);
    const layerStates = layers.map((layerEl) => ({
      element: layerEl,
      startX: offscreen,
    }));
    const panelStart = offscreen;

    gsap.set([panel, ...layers], { visibility: 'visible', xPercent: offscreen });
    resetPanelElements(panel);

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((layerState, index) => {
      tl.fromTo(
        layerState.element,
        { xPercent: layerState.startX },
        { xPercent: 0, duration: 0.5, ease: 'power4.out' },
        index * 0.07
      );
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (!itemEls.length && !socialTitle && !socialLinks.length) {
      openTlRef.current = tl;
      return tl;
    }

    const itemsStart = panelInsertTime + panelDuration * 0.15;
    const socialsStart = panelInsertTime + panelDuration * 0.4;

    if (itemEls.length) {
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: { each: 0.1, from: 'start' },
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.6,
            ease: 'power2.out',
            '--sm-num-opacity': 1,
            stagger: { each: 0.08, from: 'start' },
          },
          itemsStart + 0.1
        );
      }
    }

    if (socialTitle) {
      tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
    }
    if (socialLinks.length) {
      tl.to(
        socialLinks,
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: { each: 0.08, from: 'start' },
          onComplete: () => gsap.set(socialLinks, { clearProps: 'opacity' }),
        },
        socialsStart + 0.04
      );
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (!tl) {
      busyRef.current = false;
      return;
    }
    tl.eventCallback('onComplete', () => {
      busyRef.current = false;
    });
    tl.play(0);
  }, [buildOpenTimeline]);

  const playClose = useCallback(
    (onCompleteCallback?: () => void) => {
      openTlRef.current?.kill();
      openTlRef.current = null;

      const panel = panelRef.current;
      const layers = preLayerElsRef.current;
      if (!panel) return;

      const allLayers = [...layers, panel];
      closeTweenRef.current?.kill();
      const offscreen = getMenuOffscreenOffset(position);
      closeTweenRef.current = gsap.to(allLayers, {
        xPercent: offscreen,
        duration: 0.32,
        ease: 'power3.in',
        overwrite: 'auto',
        onComplete: () => {
          gsap.set(allLayers, { visibility: 'hidden' });
          resetPanelElements(panel);
          busyRef.current = false;
          onCompleteCallback?.();
        },
      });
    },
    [position]
  );

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    if (!icon) return;
    spinTweenRef.current?.kill();
    spinTweenRef.current = gsap.to(icon, {
      rotate: opening ? 225 : 0,
      duration: opening ? 0.8 : 0.35,
      ease: opening ? 'power4.out' : 'power3.inOut',
      overwrite: 'auto',
    });
  }, []);

  const animateText = useCallback((opening: boolean) => {
    const inner = textInnerRef.current;
    if (!inner) return;
    textCycleAnimRef.current?.kill();

    const currentLabel = opening ? 'Menu' : 'Fechar';
    const targetLabel = opening ? 'Fechar' : 'Menu';
    const sequence = [currentLabel, targetLabel, currentLabel, targetLabel, targetLabel];
    setTextLines(sequence);

    gsap.set(inner, { yPercent: 0 });
    const lineCount = sequence.length;
    const finalShift = ((lineCount - 1) / lineCount) * 100;
    textCycleAnimRef.current = gsap.to(inner, {
      yPercent: -finalShift,
      duration: 0.5 + lineCount * 0.07,
      ease: 'power4.out',
    });
  }, []);

  const toggleMenu = useCallback(() => {
    const nextOpenState = !open;
    setOpen(nextOpenState);
    if (nextOpenState) {
      stopScroll();
      onMenuOpen?.();
      playOpen();
    } else {
      startScroll();
      onMenuClose?.();
      playClose();
    }
    animateIcon(nextOpenState);
    animateText(nextOpenState);
  }, [
    open,
    playOpen,
    playClose,
    animateIcon,
    animateText,
    onMenuOpen,
    onMenuClose,
    stopScroll,
    startScroll,
  ]);

  const closeMenu = useCallback(
    (onCompleteCallback?: () => void) => {
      if (!open) {
        onCompleteCallback?.();
        return;
      }
      setOpen(false);
      startScroll();
      onMenuClose?.();
      playClose(onCompleteCallback);
      animateIcon(false);
      animateText(false);
    },
    [open, playClose, animateIcon, animateText, onMenuClose, startScroll]
  );

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (!closeOnClickAway) return;
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeOnClickAway, open, closeMenu]);

  return (
    <div
      className={`staggered-menu-wrapper ${isFixed ? 'fixed-wrapper' : ''}`}
      style={accentColor ? ({ '--sm-accent': accentColor } as React.CSSProperties) : undefined}
      data-position={position}
      data-open={open ? 'true' : 'false'}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {colors.slice(0, 4).map((layerColor, index) => (
          <div
            key={layerColor + index}
            className="sm-prelayer"
            style={{ background: layerColor }}
          />
        ))}
      </div>

      <header
        className={`staggered-menu-header transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
        aria-label="Cabeçalho de navegação"
      >
        <button
          type="button"
          className="sm-logo"
          aria-label="Voltar ao topo da página"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            closeMenu();
          }}
        >
          <span className="font-serif text-2xl 3xl:text-3xl tracking-widest uppercase select-none font-bold">
            {TEXTOS_GERAIS.marca.split(' ')[0]}.S
          </span>
        </button>
        <button
          ref={toggleBtnRef}
          className="sm-toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="staggered-menu-panel"
          onClick={toggleMenu}
          type="button"
        >
          <span ref={textWrapRef} className="sm-toggle-textWrap" aria-hidden="true">
            <span ref={textInnerRef} className="sm-toggle-textInner">
              {textLines.map((textLine, index) => (
                <span className="sm-toggle-line" key={textLine + index}>
                  {textLine}
                </span>
              ))}
            </span>
          </span>
          <span ref={iconRef} className="sm-icon" aria-hidden="true">
            <span ref={plusHRef} className="sm-icon-line" />
            <span
              ref={plusVRef}
              className="sm-icon-line"
              style={{ transform: 'translate(-50%, -50%) rotate(90deg)' }}
            />
          </span>
        </button>
      </header>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        aria-hidden={!open}
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] rose-gradient-line" aria-hidden="true" />
        <div className="sm-panel-inner">
          <nav aria-label="Navegação principal">
            <ul
              className="sm-panel-list"
              role="list"
              data-numbering={displayItemNumbering || undefined}
            >
              {items.map((menuItem, index) => (
                <li className="sm-panel-itemWrap" key={menuItem.label + index}>
                  <a
                    className="sm-panel-item"
                    href={menuItem.link}
                    aria-label={menuItem.ariaLabel}
                    data-index={index + 1}
                    data-tracking={`menu-principal-${menuItem.label.toLowerCase()}`}
                    onClick={() => closeMenu()}
                    tabIndex={open ? 0 : -1}
                  >
                    <span className="sm-panel-itemLabel">{menuItem.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {displaySocials && socialItems && socialItems.length > 0 && (
            <div className="sm-socials" aria-label="Redes Sociais">
              <h3 className="sm-socials-title">Redes Sociais</h3>
              <nav aria-label="Navegação de redes sociais">
                <ul className="sm-socials-list" role="list">
                  {socialItems.map((socialItem, index) => (
                    <li key={socialItem.label + index} className="sm-socials-item">
                      <a
                        href={socialItem.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-socials-link"
                        data-tracking={`menu-social-${socialItem.label.toLowerCase()}`}
                        tabIndex={open ? 0 : -1}
                      >
                        {socialItem.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
