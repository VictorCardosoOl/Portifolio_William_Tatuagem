export interface ForwardedScrollParams {
  currentScrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  deltaY: number;
}

export interface LeftPanelWheelParams {
  isDesktopSplit: boolean;
  leftScrollHeight: number;
  leftClientHeight: number;
  leftScrollTop: number;
  deltaY: number;
}

/**
 * Clamps a forwarded vertical wheel delta into the scrollable bounds of the right gallery pane.
 */
export function computeForwardedScrollTop({
  currentScrollTop,
  scrollHeight,
  clientHeight,
  deltaY,
}: ForwardedScrollParams): number {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  const next = currentScrollTop + deltaY;
  return Math.min(Math.max(next, 0), maxScroll);
}

/**
 * Determines whether a wheel gesture over the fixed left gallery info column
 * should forward scrolling to the right-hand image stream on desktop viewports.
 */
export function shouldForwardLeftPanelWheel({
  isDesktopSplit,
  leftScrollHeight,
  leftClientHeight,
  leftScrollTop,
  deltaY,
}: LeftPanelWheelParams): boolean {
  if (!isDesktopSplit || deltaY === 0) return false;
  const leftMaxScroll = Math.max(0, leftScrollHeight - leftClientHeight);
  if (leftMaxScroll <= 1) return true;
  if (deltaY < 0 && leftScrollTop <= 0) return true;
  if (deltaY > 0 && leftScrollTop >= leftMaxScroll - 1) return true;
  return false;
}
