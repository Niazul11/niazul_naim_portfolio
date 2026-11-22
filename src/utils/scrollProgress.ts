export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0 || scrollY <= 0) {
    return 0;
  }
  const raw = (scrollY / maxScroll) * 100;
  return Math.min(100, Math.max(0, Math.round(raw * 10) / 10));
}

export function shouldShowBackToTop(
  scrollY: number,
  thresholdPx = 400
): boolean {
  if (!Number.isFinite(scrollY) || !Number.isFinite(thresholdPx)) {
    return false;
  }
  return scrollY >= thresholdPx;
}
