export const SOFT_ROSE_PALETTE = {
  alabaster: '#F4F3F0',
  surface: '#FFFFFF',
  surfaceSubtle: '#EAE8E2',
  obsidian: '#0B0B0C',
  obsidianHover: '#222226',
  secondaryText: '#55555E',
  roseWeak: '#F9DCE6',
  roseSoft: '#F0B6CA',
  roseStronger: '#DF86A7',
} as const;

export const SOFT_ROSE_DOTS = [
  SOFT_ROSE_PALETTE.roseWeak,
  SOFT_ROSE_PALETTE.roseSoft,
  SOFT_ROSE_PALETTE.roseStronger,
] as const;

export const SOFT_ROSE_LINEAR_GRADIENT =
  'linear-gradient(90deg, #F9DCE6 0%, #F0B6CA 52%, #DF86A7 100%)';

export const SOFT_ROSE_VERTICAL_GRADIENT =
  'linear-gradient(180deg, #F9DCE6 0%, #F0B6CA 52%, #DF86A7 100%)';

export function getMenuOffscreenOffset(position: 'left' | 'right'): -100 | 100 {
  return position === 'left' ? -100 : 100;
}

export function formatSanitizedTattooSize(rawSize: string, isUnsure: boolean): string {
  if (isUnsure) {
    return 'não tenho certeza do tamanho exato ainda (preciso de ajuda para medir)';
  }
  const parsed = Number.parseInt(rawSize.trim(), 10);
  if (Number.isNaN(parsed)) {
    return 'aproximadamente 10 a 15 cm';
  }
  const clamped = Math.min(Math.max(parsed, 1), 120);
  return `${clamped} cm`;
}

export type AuraSide = 'left' | 'right';

export const SECTION_AURA_SEQUENCE: readonly { id: string; side: AuraSide; flipY: boolean }[] = [
  { id: 'hero', side: 'right', flipY: false },
  { id: 'portfolio-upper', side: 'left', flipY: false },
  { id: 'portfolio-lower', side: 'right', flipY: true },
  { id: 'manifesto', side: 'left', flipY: true },
  { id: 'processo', side: 'right', flipY: false },
  { id: 'cuidados', side: 'left', flipY: true },
  { id: 'flash', side: 'right', flipY: true },
  { id: 'about', side: 'left', flipY: false },
  { id: 'faq', side: 'right', flipY: true },
] as const;

export function getAuraImageTransform(side: AuraSide, flipY: boolean): string {
  const scaleX = side === 'left' ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  if (scaleX === 1 && scaleY === 1) return 'none';
  return `scale(${scaleX}, ${scaleY})`;
}

export function getAuraSideVeilGradient(side: AuraSide): string {
  const angle = side === 'right' ? '102deg' : '258deg';
  return `linear-gradient(${angle}, #F4F3F0 0%, rgba(244, 243, 240, 0.90) 34%, rgba(244, 243, 240, 0.32) 66%, rgba(244, 243, 240, 0.05) 100%)`;
}

