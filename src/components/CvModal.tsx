import { useEffect, useRef } from "react";
import { Download, Mail, MapPin, Phone, Printer, X } from "lucide-react";
import { getLocalizedPortfolio, type AppLanguage } from "../data/localization";
import { PROFILE } from "../data/portfolioData";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { getGlassSurfaceClass } from "../utils/uiClasses";
import { BrandLogo, GitHubMark, LinkedInMark } from "./BrandLogo";
import { PortraitImage } from "./PortraitImage";

interface CvModalProps {
  language: AppLanguage;
  open: boolean;
  onClose: () => void;
}

export function CvModal({ language, open, onClose }: CvModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useFocusTrap(dialogRef, open, onClose);

  if (!open) return null;

  const { cvModal, hero, credentials, work } = getLocalizedPortfolio(language);
  const { profile } = hero;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 dark:bg-black/72 md:p-8 print:static print:inset-auto print:block print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl text-[var(--text-primary)] shadow-2xl print:block print:max-h-none print:w-full print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:text-slate-900 print:shadow-none print:ring-0 ${getGlassSurfaceClass("elevated")}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)]/95 px-6 py-4 print:hidden">
          <span className="text-xs font-medium tracking-wide text-[var(--accent)]">
            {cvModal.headerLabel}
          </span>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{cvModal.downloadPdf}</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--glass-bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{cvModal.printLabel}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={cvModal.closeAria}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--glass-bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-7 p-6 md:p-8 print:space-y-4 print:p-0">
          <div
            data-print-avoid-break
            className="border-b border-[var(--border-hairline)] pb-6 print:pb-4"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <BrandLogo size="md" />
                <div>
                  <h2
                    id="cv-modal-title"
                    className="text-2xl font-semibold tracking-tight md:text-3xl"
                  >
                    {profile.fullName}
                  </h2>
                  <p className="mt-0.5 text-sm text-[var(--accent)]">
                    {profile.role} · {profile.discipline}
                  </p>
                </div>
              </div>

              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]">
                <PortraitImage className="h-full w-full" />
              </div>
            </div>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.email}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--highlight)]">
                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.phone}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                <GitHubMark className="h-3.5 w-3.5 shrink-0" />
                <span>github.com/{profile.githubHandle}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                <LinkedInMark className="h-3.5 w-3.5 shrink-0" />
                <span>linkedin.com/{profile.linkedinHandle}</span>
              </span>
            </div>
          </div>

          <div data-print-avoid-break>
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {cvModal.summaryTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {profile.summary}
            </p>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-6 print:pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {cvModal.educationTitle}
            </h3>
            <div className="mt-3 space-y-3 print:mt-2 print:space-y-2">
              {credentials.education.map((edu) => (
                <div
                  key={edu.degree}
                  data-print-avoid-break
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {edu.institution} · {edu.boardOrLocation}
                    </p>
                  </div>
                  <p className="font-mono-tabular text-xs text-[var(--accent)] shrink-0">
                    {edu.period} · {edu.metricLabel} {edu.metricValue}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-print-avoid-break
            className="border-t border-[var(--border-hairline)] pt-6 print:pt-4"
          >
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {cvModal.skillsTitle}
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 print:mt-2 print:gap-2">
              {credentials.skillGroups.map((group) => (
                <div key={group.category}>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-6 print:pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
              {cvModal.projectsTitle}
            </h3>
            <div className="mt-3 space-y-4 print:mt-2 print:space-y-2.5">
              {work.projects.map((proj) => (
                <div key={proj.id} data-print-avoid-break>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {proj.title} —{" "}
                    <span className="font-normal text-[var(--text-secondary)]">
                      {proj.subtitle}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--accent)]">
                    {proj.stack.join(" · ")}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-print-avoid-break
            className="grid grid-cols-1 gap-6 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-2 print:pt-4"
          >
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                {cvModal.certificationsTitle}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {credentials.certifications.map((cert) => (
                  <li key={cert.title}>
                    <span className="font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </span>{" "}
                    — {cert.issuer}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              {credentials.achievements.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                    {cvModal.achievementsTitle}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                    {credentials.achievements.map((ach) => (
                      <li key={ach.title}>
                        <span className="font-medium text-[var(--text-primary)]">
                          {ach.title}
                        </span>{" "}
                        — {ach.organization}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
                  {cvModal.languagesTitle}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {credentials.spokenLanguages
                    .map((l) => `${l.language} (${l.proficiency})`)
                    .join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
