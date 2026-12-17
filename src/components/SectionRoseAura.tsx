import React from 'react';
import { AuraSide, getAuraImageTransform, getAuraSideVeilGradient } from '@/utils/roseTheme';

interface SectionRoseAuraProps {
  side: AuraSide;
  flipY?: boolean;
  /** Optional custom vertical placement class (e.g., for extra-tall sections like Portfolio) */
  positionClassName?: string;
  /** Controls softness of the ambient aura (defaults to 0.78 to match Hero while keeping copy effortlessly legible) */
  opacityClassName?: string;
}

/**
 * Reusable granular soft-pink editorial aura matching the Hero aesthetic.
 * Melts seamlessly into the homogeneous #F4F3F0 alabaster canvas at top, bottom, and opposite side.
 * Uses its own overflow-hidden wrapper so parent sections with position:sticky remain unaffected.
 */
export const SectionRoseAura: React.FC<SectionRoseAuraProps> = ({
  side,
  flipY = false,
  positionClassName = 'inset-0',
  opacityClassName = 'opacity-[0.80]',
}) => {
  const transform = getAuraImageTransform(side, flipY);
  const sideVeil = getAuraSideVeilGradient(side);

  return (
    <div
      className={`absolute ${positionClassName} z-0 pointer-events-none select-none overflow-hidden`}
      aria-hidden="true"
    >
      <img
        src="/textures/hero-soft-pink-aura.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover object-right ${opacityClassName}`}
        style={transform !== 'none' ? { transform } : undefined}
      />

      {/* Opposite-side alabaster veil for crisp obsidian-ink legibility */}
      <div
        className="absolute inset-0"
        style={{ background: sideVeil }}
      />

      {/* Soft top & bottom melt into homogeneous #F4F3F0 so adjacent sections have zero edge seam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #F4F3F0 0%, rgba(244, 243, 240, 0) 20%, rgba(244, 243, 240, 0) 80%, #F4F3F0 100%)',
        }}
      />
    </div>
  );
};
