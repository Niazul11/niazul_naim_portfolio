export type SectionKey = 'about' | 'journey' | 'work' | 'credentials' | 'contact';
export type GlassSurfaceVariant = 'card' | 'panel' | 'elevated' | 'chip';

export const SECTION_LINK_COLOR_CLASSES: Record<SectionKey, string> = {
  about: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
  journey: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
  work: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
  credentials: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
  contact: 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
};

export function getGlassSurfaceClass(
  variant: GlassSurfaceVariant = 'card',
  interactive = false
): string {
  const interactiveSuffix = interactive ? ' glass-card-interactive' : '';
  switch (variant) {
    case 'elevated':
      return 'glass-elevated';
    case 'panel':
      return `glass-panel${interactiveSuffix}`;
    case 'chip':
      return 'glass-chip';
    case 'card':
    default:
      return `glass-card${interactiveSuffix}`;
  }
}

export function getSegmentedContainerClass(compact = false): string {
  return compact
    ? 'glass-panel inline-flex items-center gap-1 rounded-xl p-1'
    : 'glass-panel inline-flex flex-wrap items-center gap-1 rounded-xl p-1';
}

export function getSegmentedOptionClass(
  isSelected: boolean,
  size: 'xs' | 'sm' | 'md' = 'md'
): string {
  const padding =
    size === 'xs'
      ? 'px-2.5 py-1 text-[11px] leading-none rounded-lg'
      : size === 'sm'
        ? 'px-3 py-1.5 text-xs rounded-lg'
        : 'px-3.5 py-1.5 text-xs rounded-lg';

  const state = isSelected
    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-xs'
    : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--glass-bg-elevated)] hover:text-[var(--text-primary)]';

  return `inline-flex items-center justify-center gap-1.5 border font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${padding} ${state}`;
}

export function computePointerSpotlight(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>
): { xPercent: number; yPercent: number } {
  if (!rect.width || !rect.height) {
    return { xPercent: 50, yPercent: 50 };
  }
  const rawX = ((clientX - rect.left) / rect.width) * 100;
  const rawY = ((clientY - rect.top) / rect.height) * 100;
  return {
    xPercent: Math.max(0, Math.min(100, Math.round(rawX))),
    yPercent: Math.max(0, Math.min(100, Math.round(rawY))),
  };
}

export function computeMagneticTilt(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>,
  maxDeg = 4.5
): { rotateX: number; rotateY: number; spotX: number; spotY: number } {
  if (!rect.width || !rect.height) {
    return { rotateX: 0, rotateY: 0, spotX: 50, spotY: 50 };
  }
  const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
  const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
  const rotateX = Number((-ny * maxDeg).toFixed(2));
  const rotateY = Number((nx * maxDeg).toFixed(2));
  const { xPercent: spotX, yPercent: spotY } = computePointerSpotlight(clientX, clientY, rect);
  return {
    rotateX: Object.is(rotateX, -0) ? 0 : rotateX,
    rotateY: Object.is(rotateY, -0) ? 0 : rotateY,
    spotX,
    spotY,
  };
}

export function buildGitCloneCommand(repoUrl: string): string {
  const clean = repoUrl.trim().replace(/\/+$/, '');
  return clean.endsWith('.git') ? `git clone ${clean}` : `git clone ${clean}.git`;
}

