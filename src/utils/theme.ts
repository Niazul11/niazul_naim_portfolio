export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';
export type SectionId = 'about' | 'journey' | 'work' | 'credentials' | 'contact';

export function resolveThemeMode(
  preference: ThemePreference,
  systemPrefersDark: boolean
): ResolvedTheme {
  if (preference === 'dark') return 'dark';
  if (preference === 'light') return 'light';
  return systemPrefersDark ? 'dark' : 'light';
}

export function cycleThemePreference(
  current: ThemePreference,
  systemPrefersDark: boolean
): ThemePreference {
  const active = resolveThemeMode(current, systemPrefersDark);
  return active === 'dark' ? 'light' : 'dark';
}

export interface SectionPosition {
  id: SectionId;
  top: number;
}

export function getActiveSectionFromPositions(
  positions: SectionPosition[],
  offsetPx = 140
): SectionId {
  if (positions.length === 0) return 'about';

  let active = positions[0].id;
  for (const item of positions) {
    if (Number.isFinite(item.top) && item.top <= offsetPx) {
      active = item.id;
    }
  }
  return active;
}
