'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type RevealVariant = 'translate' | 'clip' | 'blur' | 'chars';

interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  variant = 'translate',
  delay = 0,
  className = '',
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const delaySec = delay / 1000;

    const ctx = gsap.context(() => {
      if (variant === 'translate') {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: delaySec,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      } else if (variant === 'clip') {
        const inner = el.querySelector('.reveal-clip-inner');
        if (inner) {
          gsap.fromTo(
            inner,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 1.0,
              delay: delaySec,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            }
          );
        }
      } else if (variant === 'blur') {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 1.06, filter: 'blur(10px)' },
          {
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 1.0,
            delay: delaySec,
            ease: 'power3.out',
            clearProps: 'transform,opacity,filter',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      } else if (variant === 'chars') {
        const chars = el.querySelectorAll('.reveal-char');
        if (chars.length) {
          gsap.fromTo(
            chars,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.025,
              delay: delaySec,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            }
          );
        }
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [variant, delay]);

  if (variant === 'clip') {
    return (
      <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
        <div className="reveal-clip-inner">{children}</div>
      </div>
    );
  }

  if (variant === 'chars' && typeof children === 'string') {
    return (
      <div ref={wrapperRef} className={className} aria-label={children}>
        {Array.from(children).map((char, idx) => (
          <span key={idx} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
            <span className="reveal-char inline-block whitespace-pre">{char}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};

export default Reveal;
