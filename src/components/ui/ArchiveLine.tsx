'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { RoseMicroDots } from '../RoseMicroDots';

interface ArchiveLineProps {
  index: string;
  label: string;
  showDots?: boolean;
  className?: string;
}

/**
 * Scroll-driven editorial hairline divider: "01 ————— LABEL"
 * Center hairline scales smoothly from 0 -> 1 as it enters the viewport.
 */
export const ArchiveLine: React.FC<ArchiveLineProps> = ({
  index,
  label,
  showDots = true,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'start 0.6'],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <div ref={ref} className={`flex items-center gap-4 w-full ${className}`}>
      <div className="flex items-center gap-3 shrink-0">
        {showDots && <RoseMicroDots />}
        <span className="font-mono text-xs tracking-[0.16em] uppercase font-medium text-[#0B0B0C] tabular-nums">
          {index}
        </span>
      </div>
      <motion.div
        aria-hidden="true"
        style={{ scaleX, opacity }}
        className="h-[1px] flex-1 bg-[#0B0B0C]/20 origin-left"
      />
      <span className="font-mono text-xs tracking-[0.16em] uppercase font-medium text-[#55555E] shrink-0">
        {label}
      </span>
    </div>
  );
};

export default ArchiveLine;
