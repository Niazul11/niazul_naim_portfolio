import { useEffect, useRef, useState } from 'react';
import { Download, Menu, Monitor, Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { PROFILE } from '../data/portfolioData';
import {
  cycleThemePreference,
  resolveThemeMode,
  type SectionId,
  type ThemePreference,
} from '../utils/theme';
import {
  getPathForRoute,
  isSameSiteInternalNavigation,
  type PageRoute,
} from '../utils/routing';
import {
  getGlassSurfaceClass,
  getSegmentedContainerClass,
  getSegmentedOptionClass,
} from '../utils/uiClasses';
import { PortraitImage } from './PortraitImage';

export interface AccessibilitySettings {
  theme: ThemePreference;
  textScale: 'standard' | 'large';
  contrast: 'standard' | 'high';
  reducedMotion: boolean;
  language: AppLanguage;
}

interface NavbarProps {
  settings: AccessibilitySettings;
  systemPrefersDark: boolean;
  activeSection: SectionId;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onUpdateSettings: (patch: Partial<AccessibilitySettings>) => void;
  onOpenCommandPalette: () => void;
}

export function Navbar({
  settings,
  systemPrefersDark,
  activeSection,
  currentRoute,
  onNavigate,
  onUpdateSettings,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const content = getLocalizedPortfolio(settings.language);
  const copy = content.nav;
  const resolvedTheme = resolveThemeMode(settings.theme, systemPrefersDark);

  const navLinks: Array<{ key: SectionId; route: PageRoute; label: string; href: string }> = [
    { key: 'about', route: 'home', label: copy.about, href: getPathForRoute('home') },
    { key: 'journey', route: 'journey', label: copy.journey, href: getPathForRoute('journey') },
    { key: 'work', route: 'work', label: copy.work, href: getPathForRoute('work') },
    { key: 'credentials', route: 'credentials', label: copy.credentials, href: getPathForRoute('credentials') },
    { key: 'contact', route: 'contact', label: copy.contact, href: getPathForRoute('contact') },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!settingsOpen && !mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSettingsOpen(false);
        setMobileOpen(false);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (settingsOpen && popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [settingsOpen, mobileOpen]);

  return (
    <>
      <header
        className={`glass-elevated sticky top-0 z-40 border-x-0 border-t-0 transition-[box-shadow] duration-150 print:hidden ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 transition-[padding] duration-150 sm:gap-3 sm:px-6 md:gap-5 md:px-10 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
        >
          {/* Left: Search + Brand */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label={content.commandPalette.triggerLabel}
              title={content.commandPalette.triggerLabel}
              className="glass-chip inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer sm:px-3"
            >
              <Search className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">{content.commandPalette.triggerLabel}</span>
            </button>

            <a
              href="/"
              onClick={(e) => {
                if (isSameSiteInternalNavigation('/', e.metaKey, e.ctrlKey, e.shiftKey, e.altKey, e.button)) {
                  e.preventDefault();
                  onNavigate('home');
                }
              }}
              className="inline-flex min-w-0 items-center gap-2 font-heading text-sm font-semibold tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent)] whitespace-nowrap shrink-0 sm:gap-2.5 sm:text-base"
            >
              <span className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] shadow-xs sm:h-8 sm:w-8">
                <PortraitImage variant="avatar" className="h-full w-full" />
              </span>
              <span className="max-[339px]:sr-only">{content.hero.profile.brandName}</span>
            </a>
          </div>

          {/* Center: Highlighted frosted pill navigation links */}
          <nav
            aria-label="Primary navigation"
            className="glass-panel hidden lg:flex items-center gap-0.5 rounded-2xl p-1"
          >
            {navLinks.map((link) => {
              const isActive =
                currentRoute === 'home' ? activeSection === link.key : currentRoute === link.route;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (isSameSiteInternalNavigation(link.href, e.metaKey, e.ctrlKey, e.shiftKey, e.altKey, e.button)) {
                      e.preventDefault();
                      onNavigate(link.route);
                    }
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-xl px-2.5 xl:px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[var(--accent)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg-elevated)]/80 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl border border-[var(--glass-border-strong)] bg-[var(--accent-subtle)] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right: Compact controls + 1 primary Download CV CTA */}
          <div className="relative flex items-center gap-1.5 shrink-0 sm:gap-2" ref={popoverRef}>
            <div
              role="group"
              aria-label={copy.languageToggleAria}
              className={`${getSegmentedContainerClass(true)} shrink-0`}
            >
              <button
                type="button"
                onClick={() => onUpdateSettings({ language: 'en' })}
                aria-pressed={settings.language === 'en'}
                className={getSegmentedOptionClass(settings.language === 'en', 'xs')}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ language: 'bn' })}
                aria-pressed={settings.language === 'bn'}
                className={getSegmentedOptionClass(settings.language === 'bn', 'xs')}
              >
                বাং
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  theme: cycleThemePreference(settings.theme, systemPrefersDark),
                })
              }
              aria-label={copy.themeToggleAria}
              title={resolvedTheme === 'dark' ? copy.lightLabel : copy.darkLabel}
              className="glass-chip hidden min-[380px]:inline-flex h-8 w-8 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer sm:h-9 sm:w-9"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-label={copy.settingsAria}
              aria-expanded={settingsOpen}
              aria-haspopup="dialog"
              title={copy.preferences}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-xl border transition-colors cursor-pointer sm:h-9 sm:w-9 ${
                settingsOpen
                  ? 'border-[var(--accent)] bg-[var(--accent-subtle)] text-[var(--accent)]'
                  : 'glass-chip text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvDownloadName}
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 shadow-[0_8px_18px_-6px_rgba(42,230,223,0.40)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.downloadCv}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
              aria-expanded={mobileOpen}
              className="glass-chip inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-xl text-[var(--text-primary)] cursor-pointer sm:h-9 sm:w-9"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <AnimatePresence>
              {settingsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  role="dialog"
                  aria-label={copy.preferencesTitle}
                  className={`absolute top-full right-0 z-50 mt-2.5 w-[calc(100vw-1.5rem)] max-w-76 rounded-xl p-4 shadow-xl ${getGlassSurfaceClass('elevated')}`}
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {copy.preferencesTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSettingsOpen(false)}
                      aria-label={copy.closePreferencesAria}
                      className="inline-flex h-6 w-6 items-center justify-center rounded text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-3.5 space-y-4 text-xs">
                    <div>
                      <span className="block font-medium text-[var(--text-secondary)]">
                        {copy.themeLabel}
                      </span>
                      <div className="glass-panel mt-1.5 grid grid-cols-3 gap-1 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ theme: 'system' })}
                          aria-pressed={settings.theme === 'system'}
                          className={getSegmentedOptionClass(settings.theme === 'system', 'xs')}
                        >
                          <Monitor className="h-3 w-3" aria-hidden="true" />
                          <span>{copy.systemLabel}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ theme: 'light' })}
                          aria-pressed={settings.theme === 'light'}
                          className={getSegmentedOptionClass(settings.theme === 'light', 'xs')}
                        >
                          <Sun className="h-3 w-3" aria-hidden="true" />
                          <span>{copy.lightLabel}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ theme: 'dark' })}
                          aria-pressed={settings.theme === 'dark'}
                          className={getSegmentedOptionClass(settings.theme === 'dark', 'xs')}
                        >
                          <Moon className="h-3 w-3" aria-hidden="true" />
                          <span>{copy.darkLabel}</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <span className="block font-medium text-[var(--text-secondary)]">
                        {copy.textSizeLabel}
                      </span>
                      <div className="glass-panel mt-1.5 grid grid-cols-2 gap-1 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ textScale: 'standard' })}
                          aria-pressed={settings.textScale === 'standard'}
                          className={getSegmentedOptionClass(settings.textScale === 'standard', 'sm')}
                        >
                          {copy.standardLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateSettings({ textScale: 'large' })}
                          aria-pressed={settings.textScale === 'large'}
                          className={getSegmentedOptionClass(settings.textScale === 'large', 'sm')}
                        >
                          {copy.largeLabel}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                      <div>
                        <p className="font-medium text-[var(--text-primary)]">
                          {copy.highContrastTitle}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {copy.highContrastDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={settings.contrast === 'high'}
                        aria-label={copy.highContrastTitle}
                        onClick={() =>
                          onUpdateSettings({
                            contrast: settings.contrast === 'high' ? 'standard' : 'high',
                          })
                        }
                        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                          settings.contrast === 'high'
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--surface)] border border-[var(--border-strong)]'
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[var(--surface-elevated)] transition-transform ${
                            settings.contrast === 'high' ? 'translate-x-4' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
                      <div>
                        <p className="font-medium text-[var(--text-primary)]">
                          {copy.reduceMotionTitle}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          {copy.reduceMotionDesc}
                        </p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={settings.reducedMotion}
                        aria-label={copy.reduceMotionTitle}
                        onClick={() =>
                          onUpdateSettings({ reducedMotion: !settings.reducedMotion })
                        }
                        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                          settings.reducedMotion
                            ? 'bg-[var(--accent)]'
                            : 'bg-[var(--surface)] border border-[var(--border-strong)]'
                        }`}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[var(--surface-elevated)] transition-transform ${
                            settings.reducedMotion ? 'translate-x-4' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Slide-in Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden print:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/55 dark:bg-black/72"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              aria-label="Mobile navigation drawer"
              className={`fixed top-0 right-0 bottom-0 flex w-72 max-w-[85vw] flex-col justify-between p-6 shadow-2xl ${getGlassSurfaceClass('elevated')}`}
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                  <span className="font-heading text-base font-semibold text-[var(--text-primary)]">
                    {content.hero.profile.brandName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={copy.closeMenuAria}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${getGlassSurfaceClass('chip')}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
                  {navLinks.map((link) => {
                    const isActive =
                      currentRoute === 'home' ? activeSection === link.key : currentRoute === link.route;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          if (isSameSiteInternalNavigation(link.href, e.metaKey, e.ctrlKey, e.shiftKey, e.altKey, e.button)) {
                            e.preventDefault();
                            onNavigate(link.route);
                          }
                          setMobileOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[var(--accent-subtle)] font-semibold text-[var(--accent)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${getGlassSurfaceClass('chip')}`}
                >
                  <Search className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{content.commandPalette.triggerLabel}</span>
                </button>
                <a
                  href={PROFILE.cvPdfPath}
                  download={PROFILE.cvDownloadName}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadCv}</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
