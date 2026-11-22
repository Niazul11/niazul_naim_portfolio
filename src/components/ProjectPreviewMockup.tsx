import { useState } from 'react';
import { Activity, ExternalLink, FlaskConical, Lock } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { getGlassSurfaceClass } from '../utils/uiClasses';

interface ProjectPreviewMockupProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectPreviewMockup({
  project,
  className = '',
}: ProjectPreviewMockupProps) {
  const [imgError, setImgError] = useState(false);

  // Research / non-deployed thesis project uses an architectural ML methodology card instead of a fake browser wireframe
  if (!project.previewImage || imgError) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[var(--diamond-glow)]/18 via-[var(--glass-bg-subtle)] to-[var(--highlight)]/18 p-4 border border-[var(--glass-border)] ${className}`}
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-semibold text-[var(--accent)]">
              <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Research · Symptom ML</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] text-[var(--highlight)]">
              <Activity className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Positive / Negative</span>
            </span>
          </div>

          <div className="my-auto grid grid-cols-3 gap-1.5 py-2 sm:gap-2">
            <div className={`rounded-lg p-2 sm:p-2.5 ${getGlassSurfaceClass('chip')}`}>
              <p className="font-mono-tabular text-[10px] font-medium text-[var(--text-muted)]">
                01 Input
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                Symptoms
              </p>
            </div>
            <div className={`rounded-lg p-2 sm:p-2.5 ${getGlassSurfaceClass('chip')}`}>
              <p className="font-mono-tabular text-[10px] font-medium text-[var(--text-muted)]">
                02 Model
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
                ML Classifier
              </p>
            </div>
            <div className={`rounded-lg p-2 sm:p-2.5 ${getGlassSurfaceClass('chip')}`}>
              <p className="font-mono-tabular text-[10px] font-medium text-[var(--text-muted)]">
                03 Result
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--highlight)]">
                Pos / Neg
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-2 font-mono-tabular text-[10px] text-[var(--text-muted)]">
            <span>Daffodil International University</span>
            <span>Python · Scikit-learn</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group/preview relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--glass-border)] bg-[var(--surface)] ${className}`}
    >
      {/* Clean Chrome Header without Nested Blur */}
      <div className="flex h-7 items-center justify-between border-b border-[var(--glass-border)] bg-[var(--surface-elevated)]/90 px-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--highlight)]/65" />
          <span className="h-2 w-2 rounded-full bg-[var(--diamond-glow)]/50" />
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]/35" />
        </div>
        <span className="inline-flex max-w-[70%] items-center gap-1 truncate font-mono-tabular text-[10px] text-[var(--text-muted)]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--highlight)]" aria-hidden="true" />
          <span className="truncate">{project.previewDomain}</span>
        </span>
        {project.liveUrl ? (
          <ExternalLink className="h-2.5 w-2.5 shrink-0 text-[var(--text-muted)] opacity-60" aria-hidden="true" />
        ) : (
          <span className="w-2.5" aria-hidden="true" />
        )}
      </div>

      {/* Real Deployed Screenshot with Snappy Hover Zoom */}
      <div className="relative h-[calc(100%-1.75rem)] w-full overflow-hidden bg-[var(--surface)]">
        <img
          src={project.previewImage}
          alt={`${project.title} live application preview`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-200 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}
