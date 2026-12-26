import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BackToTopButton } from './components/BackToTopButton';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar, type AccessibilitySettings } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { SectionDivider } from './components/SectionDivider';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SubpageBreadcrumb, SubpageFooterNav } from './components/SubpageChrome';
import { getLocalizedPortfolio } from './data/localization';
import { useActiveSection } from './hooks/useActiveSection';
import {
  getPageTitle,
  getPathForRoute,
  parseRouteFromPathname,
  type PageRoute,
} from './utils/routing';
import { cycleThemePreference, resolveThemeMode } from './utils/theme';
import { getGlassSurfaceClass } from './utils/uiClasses';

const SETTINGS_STORAGE_KEY = 'niazul-portfolio-preferences';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  theme: 'system',
  textScale: 'standard',
  contrast: 'standard',
  reducedMotion: false,
  language: 'en',
};

function loadInitialSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    const theme =
      parsed.theme === 'dark' || parsed.theme === 'light' || parsed.theme === 'system'
        ? parsed.theme
        : 'system';
    return {
      theme,
      textScale: parsed.textScale === 'large' ? 'large' : 'standard',
      contrast: parsed.contrast === 'high' ? 'high' : 'standard',
      reducedMotion: Boolean(parsed.reducedMotion),
      language: parsed.language === 'bn' ? 'bn' : 'en',
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [settings, setSettings] = useState<AccessibilitySettings>(loadInitialSettings);
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromPathname(window.location.pathname) : 'home'
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [globalToast, setGlobalToast] = useState<string | null>(null);

  const activeSection = useActiveSection();
  const resolvedTheme = resolveThemeMode(settings.theme, systemPrefersDark);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(parseRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentRoute, settings.language);
  }, [currentRoute, settings.language]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = settings.language;
    root.classList.toggle('dark', resolvedTheme === 'dark');
    root.classList.toggle('text-large', settings.textScale === 'large');
    root.classList.toggle('high-contrast', settings.contrast === 'high');
    root.classList.toggle('reduce-motion', settings.reducedMotion);

    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage can be blocked, the page works without it
    }
  }, [settings, resolvedTheme]);

  const handleUpdateSettings = (patch: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleNavigate = (route: PageRoute) => {
    const nextPath = getPathForRoute(route);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route }, '', nextPath);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: settings.reducedMotion ? 'auto' : 'smooth' });
  };

  const handleNavigateSection = (
    target: 'about' | 'journey' | 'work' | 'credentials' | 'contact'
  ) => {
    if (currentRoute === 'home') {
      window.requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({
          behavior: settings.reducedMotion ? 'auto' : 'smooth',
        });
      });
      return;
    }
    const routeMap: Record<typeof target, PageRoute> = {
      about: 'home',
      journey: 'journey',
      work: 'work',
      credentials: 'credentials',
      contact: 'contact',
    };
    handleNavigate(routeMap[target]);
  };

  const showGlobalToast = (message: string) => {
    setGlobalToast(message);
    window.setTimeout(() => {
      setGlobalToast((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const localized = getLocalizedPortfolio(settings.language);
  const selectedProject =
    selectedProjectId
      ? localized.work.projects.find((p) => p.id === selectedProjectId) ?? null
      : null;

  return (
    <MotionConfig reducedMotion={settings.reducedMotion ? 'always' : 'user'}>
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)] transition-colors duration-150">
        <div className={cvOpen ? 'print:hidden' : undefined}>
          <ReadingProgressBar />

          <Navbar
            settings={settings}
            systemPrefersDark={systemPrefersDark}
            activeSection={activeSection}
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onUpdateSettings={handleUpdateSettings}
            onOpenCommandPalette={() => setCommandOpen(true)}
          />

          <main>
            {currentRoute === 'home' ? (
              <>
                <HeroSection
                  language={settings.language}
                  reducedMotion={settings.reducedMotion}
                />

                <SectionDivider />

                <JourneySection language={settings.language} />

                <SectionDivider />

                <SelectedWorkSection
                  language={settings.language}
                  onSelectProject={(project) => setSelectedProjectId(project.id)}
                />

                <SectionDivider />

                <CredentialsSection
                  language={settings.language}
                  onOpenCv={() => setCvOpen(true)}
                />

                <SectionDivider />

                <ContactSection language={settings.language} />
              </>
            ) : (
              <>
                <SubpageBreadcrumb
                  currentRoute={currentRoute}
                  language={settings.language}
                  onNavigate={handleNavigate}
                />

                {currentRoute === 'journey' && (
                  <JourneySection language={settings.language} asPage />
                )}

                {currentRoute === 'work' && (
                  <SelectedWorkSection
                    language={settings.language}
                    onSelectProject={(project) => setSelectedProjectId(project.id)}
                    asPage
                  />
                )}

                {currentRoute === 'credentials' && (
                  <CredentialsSection
                    language={settings.language}
                    onOpenCv={() => setCvOpen(true)}
                    asPage
                  />
                )}

                {currentRoute === 'contact' && (
                  <ContactSection language={settings.language} asPage />
                )}

                <SubpageFooterNav
                  currentRoute={currentRoute}
                  language={settings.language}
                  onNavigate={handleNavigate}
                />
              </>
            )}
          </main>

          <Footer
            language={settings.language}
            onNavigate={handleNavigate}
          />
        </div>

        <ProjectModal
          language={settings.language}
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
        />

        <CvModal
          language={settings.language}
          open={cvOpen}
          onClose={() => setCvOpen(false)}
        />

        <CommandPalette
          open={commandOpen}
          language={settings.language}
          resolvedTheme={resolvedTheme}
          onClose={() => setCommandOpen(false)}
          onNavigateSection={handleNavigateSection}
          onOpenProject={(project) => setSelectedProjectId(project.id)}
          onOpenCv={() => setCvOpen(true)}
          onToggleTheme={() =>
            handleUpdateSettings({
              theme: cycleThemePreference(settings.theme, systemPrefersDark),
            })
          }
          onSwitchLanguage={() =>
            handleUpdateSettings({
              language: settings.language === 'en' ? 'bn' : 'en',
            })
          }
          onNotify={showGlobalToast}
        />

        <BackToTopButton
          language={settings.language}
          reducedMotion={settings.reducedMotion}
          hidden={Boolean(selectedProjectId) || cvOpen || commandOpen}
        />

        <AnimatePresence>
          {globalToast && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.15 }}
              role="status"
              aria-live="polite"
              className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] shadow-xl print:hidden ${getGlassSurfaceClass('elevated')}`}
            >
              <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{globalToast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
