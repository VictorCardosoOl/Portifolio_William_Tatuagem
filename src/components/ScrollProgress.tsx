'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { SPRING_SCROLL_PROGRESS } from '@/utils/motionTokens';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_SCROLL_PROGRESS);

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 h-[2px] z-[9990] pointer-events-none origin-left mix-blend-difference bg-white"
    />
  );
};

export default ScrollProgress;
