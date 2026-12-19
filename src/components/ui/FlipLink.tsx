'use client';

import React from 'react';
import { motion } from 'motion/react';

interface FlipLinkProps {
  children: string;
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  dataTracking?: string;
  tabIndex?: number;
}

const DURATION = 0.25;
const STAGGER = 0.025;

export const FlipLink: React.FC<FlipLinkProps> = ({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
  ariaLabel,
  dataTracking,
  tabIndex,
}) => {
  const letters = Array.from(children);

  const content = (
    <>
      <span className="sr-only">{children}</span>
      <span className="relative inline-flex overflow-hidden leading-[1.15]" aria-hidden="true">
        <span className="inline-flex">
          {letters.map((char, i) => (
            <motion.span
              key={`top-${i}`}
              variants={{
                initial: { y: 0 },
                hovered: { y: '-100%' },
              }}
              transition={{
                duration: DURATION,
                ease: 'easeInOut',
                delay: STAGGER * i,
              }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </span>
        <span className="absolute inset-0 inline-flex font-semibold">
          {letters.map((char, i) => (
            <motion.span
              key={`bot-${i}`}
              variants={{
                initial: { y: '100%' },
                hovered: { y: 0 },
              }}
              transition={{
                duration: DURATION,
                ease: 'easeInOut',
                delay: STAGGER * i,
              }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          ))}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        initial="initial"
        whileHover="hovered"
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        data-tracking={dataTracking}
        tabIndex={tabIndex}
        className={`inline-flex items-center cursor-pointer ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.span
      initial="initial"
      whileHover="hovered"
      onClick={onClick}
      className={`inline-flex items-center ${className}`}
    >
      {content}
    </motion.span>
  );
};

export default FlipLink;
