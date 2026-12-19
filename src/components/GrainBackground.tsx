'use client';

import React from 'react';

/**
 * Tactile Film-Grain Atmosphere (zero SVG feTurbulence & zero heavy CSS blur filter tax):
 * - 128x128 monochrome PNG texture stepped via CSS keyframes (2s steps(4) infinite)
 * - 2 opposing giant radial-gradient volumetric orbs pulsing smoothly (8s & 10s) at 60fps
 */
export const GrainBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-[45] pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Animated monochrome PNG film grain */}
      <div
        className="grain-texture-layer will-change-transform absolute -inset-[12%] opacity-[0.045] mix-blend-multiply"
        style={{
          backgroundImage: 'url("/textures/film-grain-128.png")',
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* Subtle volumetric ambient orbs using GPU-cheap radial gradients (zero blur rasterization stall) */}
      <div
        className="orb-pulse-slow absolute -top-[20vw] -right-[16vw] w-[60vw] h-[60vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(240, 182, 202, 0.28) 0%, rgba(240, 182, 202, 0.08) 42%, rgba(240, 182, 202, 0) 70%)',
        }}
      />
      <div
        className="orb-pulse-slower absolute -bottom-[20vw] -left-[16vw] w-[58vw] h-[58vw] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(223, 134, 167, 0.24) 0%, rgba(223, 134, 167, 0.06) 44%, rgba(223, 134, 167, 0) 70%)',
        }}
      />
    </div>
  );
};

export default GrainBackground;
