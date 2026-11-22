import { useEffect, useRef } from 'react';
import { Clock, Globe, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import type { ProjectItem } from '../data/portfolioData';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { formatProjectReadTime } from '../utils/portfolioFilters';
import { getGlassSurfaceClass } from '../utils/uiClasses';
import { GitHubMark } from './BrandLogo';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';
import { ProjectSymbol } from './ProjectSymbol';

interface ProjectModalProps {
  language: AppLanguage;
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ language, project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { projectModal, work } = getLocalizedPortfolio(language);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  useFocusTrap(dialogRef, Boolean(project), onClose);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 dark:bg-black/72 md:p-8 print:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={`relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl text-[var(--text-primary)] shadow-2xl ${getGlassSurfaceClass('elevated')}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)]/95 px-6 py-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--highlight)]">
                  {work.categoryLabels[project.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {projectModal.roleLabel}: <strong className="font-medium text-[var(--text-primary)]">{project.role}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span
                  aria-label={`${projectModal.readTimeLabel}: ${formatProjectReadTime(project, language)}`}
                  className="inline-flex items-center gap-1 font-mono-tabular font-medium text-[var(--accent)]"
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{formatProjectReadTime(project, language)}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={projectModal.closeAria}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${getGlassSurfaceClass('chip')}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6 p-6 md:p-8">
              <ProjectPreviewMockup project={project} />

              <div className="flex items-start gap-4">
                <ProjectSymbol kind={project.symbol} />
                <div>
                  <h2
                    id="project-modal-title"
                    className="text-2xl font-bold tracking-tight text-[var(--text-primary)] md:text-3xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--accent)] md:text-base">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className={`rounded-xl p-4 ${getGlassSurfaceClass('panel')}`}>
                  <h3 className="font-mono-tabular text-xs font-semibold text-[var(--text-muted)]">
                    {projectModal.problemTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.problem}
                  </p>
                </div>
                <div className={`rounded-xl p-4 ${getGlassSurfaceClass('panel')}`}>
                  <h3 className="font-mono-tabular text-xs font-semibold text-[var(--highlight)]">
                    {projectModal.solutionTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className={`rounded-xl p-4 ${getGlassSurfaceClass('panel')}`}>
                <h3 className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                  {projectModal.architectureTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {project.architectureNote}
                </p>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-5">
                <h3 className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                  {projectModal.highlightsTitle}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-5">
                <h3 className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                  {projectModal.challengesTitle}
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--highlight)]"
                        aria-hidden="true"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-5">
                <h3 className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                  {projectModal.stackTitle}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full px-3 py-1 font-mono-tabular text-xs font-medium text-[var(--text-primary)] ${getGlassSurfaceClass('chip')}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{projectModal.openDemo}</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] ${getGlassSurfaceClass('chip')}`}
                >
                  <GitHubMark className="h-3.5 w-3.5" />
                  <span>{projectModal.viewRepo}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
