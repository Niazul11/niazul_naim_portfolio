import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Languages,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { PROFILE, type ProjectItem } from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { copyToClipboard } from '../utils/clipboard';
import {
  filterCommandItems,
  wrapCommandIndex,
  type CommandGroup,
  type CommandPaletteEntry,
} from '../utils/commandPalette';
import { getGlassSurfaceClass } from '../utils/uiClasses';

interface CommandPaletteProps {
  open: boolean;
  language: AppLanguage;
  resolvedTheme: 'light' | 'dark';
  onClose: () => void;
  onNavigateSection?: (target: 'about' | 'journey' | 'work' | 'credentials' | 'contact') => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenCv: () => void;
  onToggleTheme: () => void;
  onSwitchLanguage: () => void;
  onNotify: (message: string) => void;
}

const GROUP_ORDER: CommandGroup[] = ['navigate', 'projects', 'actions'];

export function CommandPalette({
  open,
  language,
  resolvedTheme,
  onClose,
  onNavigateSection,
  onOpenProject,
  onOpenCv,
  onToggleTheme,
  onSwitchLanguage,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const content = getLocalizedPortfolio(language);
  const copy = content.commandPalette;

  const entries = useMemo<CommandPaletteEntry[]>(() => {
    const navEntries: CommandPaletteEntry[] = [
      {
        id: 'nav-about',
        group: 'navigate',
        title: content.nav.about,
        subtitle: content.hero.availabilityLabel,
        keywords: ['about', 'hero', 'intro', 'পরিচিতি'],
        shortcut: '#about',
      },
      {
        id: 'nav-journey',
        group: 'navigate',
        title: content.nav.journey,
        subtitle: content.journey.heading,
        keywords: ['journey', 'experience', 'timeline', 'অভিজ্ঞতা'],
        shortcut: '#journey',
      },
      {
        id: 'nav-work',
        group: 'navigate',
        title: content.nav.work,
        subtitle: content.work.heading,
        keywords: ['work', 'projects', 'portfolio', 'প্রজেক্ট'],
        shortcut: '#work',
      },
      {
        id: 'nav-credentials',
        group: 'navigate',
        title: content.nav.credentials,
        subtitle: content.credentials.heading,
        keywords: ['skills', 'education', 'certifications', 'stack', 'যোগ্যতা'],
        shortcut: '#credentials',
      },
      {
        id: 'nav-contact',
        group: 'navigate',
        title: content.nav.contact,
        subtitle: content.contact.heading,
        keywords: ['contact', 'email', 'phone', 'hire', 'যোগাযোগ'],
        shortcut: '#contact',
      },
    ];

    const projectEntries: CommandPaletteEntry[] = content.work.projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'projects',
      title: project.title,
      subtitle: project.subtitle,
      keywords: [project.category, ...project.stack, project.year],
      shortcut: project.category,
    }));

    const actionEntries: CommandPaletteEntry[] = [
      {
        id: 'action-cv',
        group: 'actions',
        title: copy.actions.viewCv,
        subtitle: content.credentials.openCvButton,
        keywords: ['cv', 'resume', 'pdf', 'সিভি'],
      },
      {
        id: 'action-theme',
        group: 'actions',
        title: copy.actions.toggleTheme,
        subtitle: resolvedTheme === 'dark' ? content.nav.lightLabel : content.nav.darkLabel,
        keywords: ['theme', 'dark', 'light', 'mode', 'থিম'],
      },
      {
        id: 'action-lang',
        group: 'actions',
        title: copy.actions.switchLanguage,
        subtitle: language === 'en' ? 'EN → বাংলা' : 'বাংলা → EN',
        keywords: ['language', 'bangla', 'english', 'bn', 'en', 'ভাষা'],
      },
      {
        id: 'action-copy-email',
        group: 'actions',
        title: copy.actions.copyEmail,
        subtitle: content.contact.emailLabel,
        keywords: ['email', 'mail', 'copy', 'gmail', 'ইমেইল'],
      },
      {
        id: 'action-copy-phone',
        group: 'actions',
        title: copy.actions.copyPhone,
        subtitle: content.contact.phoneLabel,
        keywords: ['phone', 'call', 'mobile', 'copy', 'ফোন'],
      },
    ];

    return [...navEntries, ...projectEntries, ...actionEntries];
  }, [content, copy, language, resolvedTheme]);

  const filtered = useMemo(() => filterCommandItems(entries, query), [entries, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useFocusTrap(dialogRef, open, onClose);

  const executeEntry = async (entry: CommandPaletteEntry) => {
    if (entry.id.startsWith('nav-')) {
      const targetId = entry.id.replace('nav-', '') as
        | 'about'
        | 'journey'
        | 'work'
        | 'credentials'
        | 'contact';
      onClose();
      if (onNavigateSection) {
        onNavigateSection(targetId);
      } else {
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    if (entry.id.startsWith('project-')) {
      const projectId = entry.id.replace('project-', '');
      const found = content.work.projects.find((p) => p.id === projectId);
      onClose();
      if (found) {
        onOpenProject(found);
      }
      return;
    }

    if (entry.id === 'action-cv') {
      onClose();
      onOpenCv();
      return;
    }

    if (entry.id === 'action-theme') {
      onToggleTheme();
      onClose();
      return;
    }

    if (entry.id === 'action-lang') {
      onSwitchLanguage();
      onClose();
      return;
    }

    if (entry.id === 'action-copy-email') {
      const ok = await copyToClipboard(PROFILE.email);
      onClose();
      if (ok) onNotify(content.contact.copiedToast);
      return;
    }

    if (entry.id === 'action-copy-phone') {
      const ok = await copyToClipboard(PROFILE.phone);
      onClose();
      if (ok) onNotify(content.contact.copiedPhoneToast);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => wrapCommandIndex(prev, 1, filtered.length));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => wrapCommandIndex(prev, -1, filtered.length));
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      void executeEntry(filtered[activeIndex]);
    }
  };

  const renderIcon = (entry: CommandPaletteEntry) => {
    if (entry.group === 'navigate') {
      return <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />;
    }
    if (entry.group === 'projects') {
      return <FolderGit2 className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />;
    }
    if (entry.id === 'action-cv') {
      return <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />;
    }
    if (entry.id === 'action-theme') {
      return resolvedTheme === 'dark' ? (
        <Sun className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
      );
    }
    if (entry.id === 'action-lang') {
      return <Languages className="h-3.5 w-3.5 text-[var(--highlight)]" aria-hidden="true" />;
    }
    return <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/55 px-4 pt-[12vh] dark:bg-black/72 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={copy.triggerLabel}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className={`w-full max-w-xl overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl ${getGlassSurfaceClass('elevated')}`}
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                aria-label={copy.placeholder}
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="glass-chip inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-xs text-[var(--text-muted)]">
                  {copy.emptyState}
                </p>
              ) : (
                GROUP_ORDER.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono-tabular text-[11px] font-semibold text-[var(--text-muted)]">
                        {copy.groups[group]}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((entry) => {
                          const flatIdx = filtered.indexOf(entry);
                          const isSelected = flatIdx === activeIndex;
                          return (
                            <button
                              key={entry.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={() => void executeEntry(entry)}
                              className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-100 cursor-pointer ${
                                isSelected
                                  ? 'bg-[var(--accent-subtle)] text-[var(--text-primary)]'
                                  : 'text-[var(--text-secondary)]'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="glass-chip inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
                                  {renderIcon(entry)}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                                    {entry.title}
                                  </p>
                                  <p className="truncate text-[11px] text-[var(--text-muted)]">
                                    {entry.subtitle}
                                  </p>
                                </div>
                              </div>
                              {entry.shortcut && (
                                <span className="shrink-0 font-mono-tabular text-[11px] text-[var(--text-muted)]">
                                  {entry.shortcut}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="border-t border-[var(--border-hairline)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
              <span>{copy.footerHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
