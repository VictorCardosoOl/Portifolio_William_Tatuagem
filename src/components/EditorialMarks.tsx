'use client';

import React from 'react';
import {
  EDITORIAL_ROSE_DOTS,
  EDITORIAL_ROSE_GRADIENT,
  formatEditorialSectionLabel,
} from '@/utils/editorial';

interface RoseMicroDotsProps {
  className?: string;
}

/**
 * Signature minimal editorial mark: 3 micro-dots (6px each) in light-to-deeper dusty rose.
 */
export const RoseMicroDots: React.FC<RoseMicroDotsProps> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 shrink-0 ${className}`} aria-hidden="true">
    {EDITORIAL_ROSE_DOTS.map((color) => (
      <span
        key={color}
        className="w-[6px] h-[6px] rounded-full inline-block"
        style={{ backgroundColor: color }}
      />
    ))}
  </span>
);

interface SectionDividerProps {
  index: number;
  label: string;
  rightLabel?: string;
  className?: string;
}

/**
 * Editorial numbered hairline divider: "01 — NOME DA SEÇÃO" + 1px hairline + 3 rose micro-dots.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  index,
  label,
  rightLabel,
  className = '',
}) => (
  <div className={`w-full flex items-center gap-4 ${className}`}>
    <div className="inline-flex items-center gap-3 shrink-0">
      <RoseMicroDots />
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#55555E] tabular-nums">
        {formatEditorialSectionLabel(index, label)}
      </span>
    </div>
    <div className="flex-1 h-px bg-[#0B0B0C]/10" aria-hidden="true" />
    {rightLabel && (
      <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#55555E] tabular-nums shrink-0">
        {rightLabel}
      </span>
    )}
  </div>
);

interface GradientHairlineProps {
  className?: string;
}

/**
 * Surgical 2px top accent rule using the light-pink-to-deeper-rose linear gradient.
 */
export const GradientHairline: React.FC<GradientHairlineProps> = ({ className = '' }) => (
  <div
    className={`h-[2px] w-full shrink-0 ${className}`}
    style={{ background: EDITORIAL_ROSE_GRADIENT }}
    aria-hidden="true"
  />
);
