import { useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, Check, Eye, FolderGit2, Globe, Star, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import type { ProjectCategory, ProjectItem } from '../data/portfolioData';
import { useGlassSpotlight } from '../hooks/useGlassSpotlight';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { copyToClipboard } from '../utils/clipboard';
import {
  CARD_INITIAL,
  CARD_VISIBLE,
  ENTRY_VIEWPORT,
  SECTION_HEADER_INITIAL,
  SECTION_HEADER_VISIBLE,
  getStaggerTransition,
} from '../utils/motionPresets';
import {
  PROJECT_CATEGORIES,
  countProjectsByCategory,
  filterProjectsByCategory,
  getRepoLanguageDotClass,
} from '../utils/portfolioFilters';
import {
  buildGitCloneCommand,
  getGlassSurfaceClass,
  getSegmentedContainerClass,
  getSegmentedOptionClass,
} from '../utils/uiClasses';
import { GitHubMark } from './BrandLogo';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';

interface SelectedWorkSectionProps {
  language: AppLanguage;
  onSelectProject: (project: ProjectItem) => void;
  asPage?: boolean;
}

export function SelectedWorkSection({
  language,
  onSelectProject,
  asPage = false,
}: SelectedWorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);
  const { work } = getLocalizedPortfolio(language);
  const visibleProjects = filterProjectsByCategory(work.projects, activeCategory);
  const archiveReveal = useScrollReveal<HTMLDivElement>({ delayIndex: 1 });
  const spotlight = useGlassSpotlight();

  const handleCopyClone = async (repoName: string, repoUrl: string) => {
    const ok = await copyToClipboard(buildGitCloneCommand(repoUrl));
    if (ok) {
      setCopiedRepo(repoName);
      window.setTimeout(() => {
        setCopiedRepo((prev) => (prev === repoName ? null : prev));
      }, 2200);
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % PROJECT_CATEGORIES.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + PROJECT_CATEGORIES.length) % PROJECT_CATEGORIES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = PROJECT_CATEGORIES.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nextCategory = PROJECT_CATEGORIES[nextIndex];
    setActiveCategory(nextCategory);
    const parent = event.currentTarget.parentElement;
    const buttons = parent?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons?.[nextIndex]?.focus();
  };

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-glass-mesh-work py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={SECTION_HEADER_INITIAL}
          whileInView={SECTION_HEADER_VISIBLE}
          viewport={ENTRY_VIEWPORT}
          transition={getStaggerTransition(0)}
          className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-3">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.06em] text-[var(--accent)]">
              {work.sectionLabel}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-9 xl:flex-row xl:items-end xl:justify-between">
            {asPage ? (
              <h1
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {work.heading}
              </h1>
            ) : (
              <h2
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {work.heading}
              </h2>
            )}

            <div
              role="tablist"
              aria-label={work.filterAria}
              className={`${getSegmentedContainerClass()} print:hidden`}
            >
              {PROJECT_CATEGORIES.map((category, idx) => {
                const isSelected = activeCategory === category;
                const count = countProjectsByCategory(work.projects, category);
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={getSegmentedOptionClass(isSelected, 'sm')}
                  >
                    <span>{work.categoryLabels[category]}</span>
                    <span
                      className={`font-mono-tabular text-[11px] ${
                        isSelected ? 'opacity-90' : 'opacity-70'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <div
          data-testid="project-grid"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.article
                layout="position"
                key={project.id}
                initial={CARD_INITIAL}
                animate={CARD_VISIBLE}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={getStaggerTransition(idx, 0.20, 0.03)}
                onMouseMove={spotlight.onMouseMove}
                className={`group flex h-full flex-col justify-between rounded-2xl p-5 hover:-translate-y-0.5 md:p-6 ${getGlassSurfaceClass('card', true)}`}
              >
                <div className="flex flex-1 flex-col">
                  {/* Top Aspect-Video Preview */}
                  <ProjectPreviewMockup project={project} />

                  {/* Clean Unboxed Metadata + Featured Tag */}
                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--highlight)]">
                        {work.categoryLabels[project.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                    </div>
                    {project.featured && (
                      <span className="font-mono-tabular text-[11px] font-semibold text-[var(--accent)]">
                        {work.featuredBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-bold tracking-[-0.015em] text-[var(--text-primary)] md:text-2xl">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`${work.detailsButton}: ${project.title}`}
                      className="text-left transition-colors hover:text-[var(--accent)] cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-secondary)]">
                    {project.summary}
                  </p>

                  {/* Tech stack square-rounded diamond glass chips */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="glass-chip rounded-lg px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="glass-chip rounded-lg px-2 py-0.5 font-mono-tabular text-[11px] text-[var(--text-muted)]">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                {/* Pinned Bottom Action Row */}
                <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[var(--border-hairline)] pt-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] print:hidden cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{work.detailsButton}</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/demo inline-flex items-center gap-1.5 text-[var(--highlight)] transition-colors hover:text-[var(--highlight-hover)]"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{work.liveDemoLink}</span>
                      <ArrowUpRight
                        className="h-3 w-3 transition-transform duration-150 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>{work.githubLink}</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Redesigned Compact Open-Source Archive Table */}
        <motion.div
          ref={archiveReveal.ref}
          {...archiveReveal.revealProps}
          className={`mt-10 rounded-2xl p-6 md:p-7 ${getGlassSurfaceClass('card', true)}`}
        >
          <div className="flex flex-col gap-3 border-b border-[var(--border-hairline)] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text-primary)]">
              <FolderGit2 className="h-4 w-4 text-[var(--highlight)]" strokeWidth={1.75} aria-hidden="true" />
              <span>{work.archiveTitle}</span>
            </div>
            <a
              href="https://github.com/Niazul11?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
            >
              <GitHubMark className="h-3.5 w-3.5" />
              <span>{work.allReposLink}</span>
            </a>
          </div>

          <div className="mt-2 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[11px] font-medium text-[var(--text-muted)]">
                  <th scope="col" className="py-3 pr-4 font-mono-tabular">
                    {work.repoColName}
                  </th>
                  <th scope="col" className="hidden py-3 px-4 font-mono-tabular sm:table-cell">
                    {work.repoColLang}
                  </th>
                  <th scope="col" className="hidden py-3 px-4 font-mono-tabular md:table-cell">
                    {work.repoColUpdated}
                  </th>
                  <th scope="col" className="py-3 pl-4 text-right font-mono-tabular">
                    {work.sourceLink}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {work.archiveRepos.map((repo) => (
                  <tr
                    key={repo.name}
                    className="transition-colors hover:bg-[var(--glass-bg-subtle)]"
                  >
                    <td className="py-3.5 pr-4 align-top">
                      <p className="font-semibold text-sm text-[var(--text-primary)]">
                        {repo.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {repo.description}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 sm:hidden">
                        <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] text-[var(--text-secondary)]">
                          <span className={`h-2 w-2 rounded-full ${getRepoLanguageDotClass(repo.language)}`} />
                          {repo.language}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[var(--text-muted)]">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      </div>
                    </td>
                    <td className="hidden py-3.5 px-4 align-middle whitespace-nowrap sm:table-cell">
                      <span className="inline-flex items-center gap-2 font-mono-tabular text-xs text-[var(--text-secondary)]">
                        <span className={`h-2.5 w-2.5 rounded-full ${getRepoLanguageDotClass(repo.language)}`} />
                        {repo.language}
                      </span>
                    </td>
                    <td className="hidden py-3.5 px-4 align-middle whitespace-nowrap md:table-cell">
                      <div className="flex items-center gap-3 font-mono-tabular text-xs text-[var(--text-muted)]">
                        <span>{repo.updatedAt}</span>
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {repo.stars}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 pl-4 text-right align-middle whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyClone(repo.name, repo.githubUrl)}
                          aria-label={`${work.copyCloneLabel} ${repo.name}`}
                          title={buildGitCloneCommand(repo.githubUrl)}
                          className="glass-chip hidden sm:inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono-tabular text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer print:hidden"
                        >
                          {copiedRepo === repo.name ? (
                            <>
                              <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                              <span className="text-[var(--accent)]">{work.copiedCloneLabel}</span>
                            </>
                          ) : (
                            <>
                              <Terminal className="h-3 w-3" aria-hidden="true" />
                              <span>{work.copyCloneLabel}</span>
                            </>
                          )}
                        </button>
                        <a
                          href={repo.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
                        >
                          <GitHubMark className="h-3.5 w-3.5" />
                          <span>{work.sourceLink}</span>
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
