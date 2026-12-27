export type SectionId = 'work' | 'techpulse' | 'study' | 'more' | 'about' | 'contact';

// The old site had separate pages. Their links still work and jump to the right part.
const OLD_PAGES: Record<string, SectionId> = {
  '/work': 'work',
  '/projects': 'work',
  '/about': 'about',
  '/journey': 'about',
  '/experience': 'about',
  '/credentials': 'about',
  '/skills': 'about',
  '/education': 'about',
  '/contact': 'contact',
};

export function sectionForPath(pathname: string): SectionId | null {
  return OLD_PAGES[pathname.replace(/\/+$/, '').toLowerCase()] ?? null;
}
