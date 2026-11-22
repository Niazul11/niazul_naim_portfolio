import type { AppLanguage } from '../data/localization';

export type PageRoute = 'home' | 'journey' | 'work' | 'credentials' | 'contact';

export const PAGE_ROUTES: PageRoute[] = [
  'home',
  'journey',
  'work',
  'credentials',
  'contact',
];

export function parseRouteFromPathname(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  switch (normalized) {
    case '/journey':
    case '/experience':
      return 'journey';
    case '/work':
    case '/projects':
      return 'work';
    case '/credentials':
    case '/skills':
    case '/education':
      return 'credentials';
    case '/contact':
      return 'contact';
    case '/':
    case '/about':
    case '/home':
    default:
      return 'home';
  }
}

export function getPathForRoute(route: PageRoute): string {
  switch (route) {
    case 'journey':
      return '/journey';
    case 'work':
      return '/work';
    case 'credentials':
      return '/credentials';
    case 'contact':
      return '/contact';
    case 'home':
    default:
      return '/';
  }
}

export function getPageTitle(route: PageRoute, language: AppLanguage = 'en'): string {
  if (language === 'bn') {
    switch (route) {
      case 'journey':
        return 'অভিজ্ঞতা ও যাত্রা — মোঃ নিয়াজুল ইসলাম নাঈম';
      case 'work':
        return 'প্রজেক্ট ও গবেষণা — মোঃ নিয়াজুল ইসলাম নাঈম';
      case 'credentials':
        return 'যোগ্যতা, শিক্ষা ও দক্ষতা — মোঃ নিয়াজুল ইসলাম নাঈম';
      case 'contact':
        return 'যোগাযোগ — মোঃ নিয়াজুল ইসলাম নাঈম';
      case 'home':
      default:
        return 'মোঃ নিয়াজুল ইসলাম নাঈম — ফুল-স্ট্যাক ডেভেলপার';
    }
  }

  switch (route) {
    case 'journey':
      return 'Experience & Journey — Md. Niazul Islam Naim';
    case 'work':
      return 'Projects & Research — Md. Niazul Islam Naim';
    case 'credentials':
      return 'Credentials & Education — Md. Niazul Islam Naim';
    case 'contact':
      return 'Contact — Md. Niazul Islam Naim';
    case 'home':
    default:
      return 'Md. Niazul Islam Naim — Full-Stack Developer';
  }
}

export function isSameSiteInternalNavigation(
  href: string,
  metaKey: boolean,
  ctrlKey: boolean,
  shiftKey: boolean,
  altKey: boolean,
  button: number
): boolean {
  if (metaKey || ctrlKey || shiftKey || altKey || button !== 0) {
    return false;
  }
  return href.startsWith('/');
}
