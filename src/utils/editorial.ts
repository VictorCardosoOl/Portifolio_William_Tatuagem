/**
 * Pure helpers for Archival Editorial Light tokens, staggered menu positioning,
 * and WhatsApp project briefing size formatting.
 */

export const EDITORIAL_ROSE_DOTS = ['#F5C6D6', '#E699B5', '#CF7498'] as const;

export const EDITORIAL_ROSE_GRADIENT =
  'linear-gradient(90deg, #F5C6D6 0%, #E699B5 52%, #CF7498 100%)';

export type MenuPosition = 'left' | 'right';

/**
 * Returns the offscreen xPercent offset for the staggered menu drawer when closed.
 */
export function getMenuOffscreenOffset(position: MenuPosition): number {
  return position === 'left' ? -100 : 100;
}

/**
 * Formats a section index in archival monospace notation (e.g. "01 — PORTFÓLIO").
 */
export function formatEditorialSectionLabel(index: number, title: string): string {
  const padded = String(Math.max(0, Math.floor(index))).padStart(2, '0');
  return `${padded} — ${title.trim().toUpperCase()}`;
}

/**
 * Normalizes and clamps user-entered tattoo size in centimeters for WhatsApp briefing.
 */
export function formatSanitizedSize(rawSize: string, isUnsure: boolean): string {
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
