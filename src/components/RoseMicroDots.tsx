import React from 'react';
import { SOFT_ROSE_DOTS } from '@/utils/roseTheme';

interface RoseMicroDotsProps {
  className?: string;
}

export const RoseMicroDots: React.FC<RoseMicroDotsProps> = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 shrink-0 ${className}`} aria-hidden="true">
    {SOFT_ROSE_DOTS.map((color) => (
      <span
        key={color}
        className="w-[6px] h-[6px] rounded-full inline-block ring-1 ring-[#0B0B0C]/10"
        style={{ backgroundColor: color }}
      />
    ))}
  </span>
);
