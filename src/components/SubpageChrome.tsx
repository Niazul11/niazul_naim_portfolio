import { ArrowLeft, ArrowRight, ChevronRight, Home } from 'lucide-react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import {
  getPathForRoute,
  isSameSiteInternalNavigation,
  type PageRoute,
} from '../utils/routing';
import { getGlassSurfaceClass } from '../utils/uiClasses';

interface SubpageBreadcrumbProps {
  currentRoute: Exclude<PageRoute, 'home'>;
  language: AppLanguage;
  onNavigate: (route: PageRoute) => void;
}

export function SubpageBreadcrumb({
  currentRoute,
  language,
  onNavigate,
}: SubpageBreadcrumbProps) {
  const { nav } = getLocalizedPortfolio(language);

  const routeLabelMap: Record<Exclude<PageRoute, 'home'>, string> = {
    journey: nav.journey,
    work: nav.work,
    credentials: nav.credentials,
    contact: nav.contact,
  };

  return (
    <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-band)]/55 py-3">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 md:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs">
          <a
            href="/"
            onClick={(e) => {
              if (
                isSameSiteInternalNavigation(
                  '/',
                  e.metaKey,
                  e.ctrlKey,
                  e.shiftKey,
                  e.altKey,
                  e.button
                )
              ) {
                e.preventDefault();
                onNavigate('home');
              }
            }}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{nav.homeLabel}</span>
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
          <span className="font-semibold text-[var(--accent)]" aria-current="page">
            {routeLabelMap[currentRoute]}
          </span>
        </nav>

        <a
          href="/"
          onClick={(e) => {
            if (
              isSameSiteInternalNavigation(
                '/',
                e.metaKey,
                e.ctrlKey,
                e.shiftKey,
                e.altKey,
                e.button
              )
            ) {
              e.preventDefault();
              onNavigate('home');
            }
          }}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{nav.backToHome}</span>
        </a>
      </div>
    </div>
  );
}

interface SubpageFooterNavProps {
  currentRoute: Exclude<PageRoute, 'home'>;
  language: AppLanguage;
  onNavigate: (route: PageRoute) => void;
}

export function SubpageFooterNav({
  currentRoute,
  language,
  onNavigate,
}: SubpageFooterNavProps) {
  const { nav } = getLocalizedPortfolio(language);

  const nextRouteMap: Record<
    Exclude<PageRoute, 'home'>,
    { route: PageRoute; label: string }
  > = {
    journey: { route: 'work', label: nav.work },
    work: { route: 'credentials', label: nav.credentials },
    credentials: { route: 'contact', label: nav.contact },
    contact: { route: 'home', label: nav.homeLabel },
  };

  const next = nextRouteMap[currentRoute];
  const nextHref = getPathForRoute(next.route);

  return (
    <div className="border-t border-[var(--border-hairline)] bg-[var(--canvas)] py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="/"
          onClick={(e) => {
            if (
              isSameSiteInternalNavigation(
                '/',
                e.metaKey,
                e.ctrlKey,
                e.shiftKey,
                e.altKey,
                e.button
              )
            ) {
              e.preventDefault();
              onNavigate('home');
            }
          }}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] ${getGlassSurfaceClass('panel', true)}`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{nav.backToHome}</span>
        </a>

        <a
          href={nextHref}
          onClick={(e) => {
            if (
              isSameSiteInternalNavigation(
                nextHref,
                e.metaKey,
                e.ctrlKey,
                e.shiftKey,
                e.altKey,
                e.button
              )
            ) {
              e.preventDefault();
              onNavigate(next.route);
            }
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <span>
            {nav.nextPageLabel}: {next.label}
          </span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
