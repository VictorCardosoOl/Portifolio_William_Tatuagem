'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { SPRING_TILT } from '@/utils/motionTokens';

interface TiltProps {
  children: React.ReactNode;
  maxTilt?: number;
  className?: string;
  glare?: boolean;
}

export const Tilt: React.FC<TiltProps> = ({
  children,
  maxTilt = 8,
  className = '',
  glare = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [maxTilt, -maxTilt]), SPRING_TILT);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-maxTilt, maxTilt]), SPRING_TILT);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    normX.set(Math.max(-0.5, Math.min(0.5, xPct)));
    normY.set(Math.max(-0.5, Math.min(0.5, yPct)));
  };

  const handleMouseLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative h-full w-full group/tilt transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(11,11,12,0.10)]"
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/tilt:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-white/0 via-white/55 to-white/0 mix-blend-soft-light z-30"
          />
        )}
      </motion.div>
    </div>
  );
};

export default Tilt;
