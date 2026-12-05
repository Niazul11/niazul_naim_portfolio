import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Award,
  Code2,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Layout,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { getLocalizedPortfolio, type AppLanguage } from "../data/localization";
import type { CertificationItem } from "../data/portfolioData";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { useGlassSpotlight } from "../hooks/useGlassSpotlight";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  ENTRY_VIEWPORT,
  SECTION_HEADER_INITIAL,
  SECTION_HEADER_VISIBLE,
  getStaggerTransition,
} from "../utils/motionPresets";
import { getSkillProficiencyDots } from "../utils/portfolioFilters";
import {
  getGlassSurfaceClass,
  getSegmentedContainerClass,
  getSegmentedOptionClass,
} from "../utils/uiClasses";
import { IssuerMark } from "./BrandLogo";

type CredentialTab = "stack" | "education" | "certifications";

const TABS: CredentialTab[] = ["stack", "education", "certifications"];

interface CredentialsSectionProps {
  language: AppLanguage;
  onOpenCv: () => void;
  asPage?: boolean;
}

export function CredentialsSection({
  language,
  onOpenCv,
  asPage = false,
}: CredentialsSectionProps) {
  const [activeTab, setActiveTab] = useState<CredentialTab>("stack");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null,
  );
  const certDialogRef = useRef<HTMLDivElement>(null);

  const { credentials } = getLocalizedPortfolio(language);
  const contentReveal = useScrollReveal<HTMLDivElement>({ delayIndex: 1 });
  const spotlight = useGlassSpotlight();

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedCert]);

  useFocusTrap(certDialogRef, Boolean(selectedCert), () =>
    setSelectedCert(null),
  );

  const categoryIcons = {
    code: <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />,
    layout: (
      <Layout className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />
    ),
    database: (
      <Database className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
    ),
    wrench: (
      <Wrench className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />
    ),
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveTab(TABS[nextIndex]);
    const buttons =
      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    buttons?.[nextIndex]?.focus();
  };

  return (
    <section
      id="credentials"
      className="relative overflow-hidden bg-glass-mesh-credentials py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Aligned Section Header matching Journey & Selected Work */}
        <motion.div
          initial={SECTION_HEADER_INITIAL}
          whileInView={SECTION_HEADER_VISIBLE}
          viewport={ENTRY_VIEWPORT}
          transition={getStaggerTransition(0)}
          className="grid grid-cols-1 gap-6 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.06em] text-[var(--accent)]">
              {credentials.sectionLabel}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-8 xl:flex-row xl:items-end xl:justify-between">
            {asPage ? (
              <h1
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: "balance" }}
              >
                {credentials.heading}
              </h1>
            ) : (
              <h2
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: "balance" }}
              >
                {credentials.heading}
              </h2>
            )}

            <div
              role="tablist"
              aria-label={credentials.tabsAria}
              className={`${getSegmentedContainerClass()} max-w-full print:hidden`}
            >
              <button
                type="button"
                role="tab"
                tabIndex={activeTab === "stack" ? 0 : -1}
                aria-selected={activeTab === "stack"}
                onClick={() => setActiveTab("stack")}
                onKeyDown={(e) => handleTabKeyDown(e, 0)}
                className={getSegmentedOptionClass(activeTab === "stack", "md")}
              >
                {credentials.tabStack}
              </button>
              <button
                type="button"
                role="tab"
                tabIndex={activeTab === "education" ? 0 : -1}
                aria-selected={activeTab === "education"}
                onClick={() => setActiveTab("education")}
                onKeyDown={(e) => handleTabKeyDown(e, 1)}
                className={getSegmentedOptionClass(
                  activeTab === "education",
                  "md",
                )}
              >
                {credentials.tabEducation}
              </button>
              <button
                type="button"
                role="tab"
                tabIndex={activeTab === "certifications" ? 0 : -1}
                aria-selected={activeTab === "certifications"}
                onClick={() => setActiveTab("certifications")}
                onKeyDown={(e) => handleTabKeyDown(e, 2)}
                className={getSegmentedOptionClass(
                  activeTab === "certifications",
                  "md",
                )}
              >
                {credentials.tabCertifications}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Flush 2-Column Content Split */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Left Overview Card */}
          <div className="lg:col-span-4">
            <div
              className={`space-y-5 rounded-2xl p-6 lg:sticky lg:top-24 ${getGlassSurfaceClass("panel", true)}`}
            >
              <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                {credentials.intro}
              </p>

              {credentials.achievements.length > 0 && (
                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                    <Award
                      className="h-3.5 w-3.5 text-[var(--highlight)]"
                      aria-hidden="true"
                    />
                    <span>{credentials.achievementsTitle}</span>
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs leading-[1.6] text-[var(--text-secondary)]">
                    {credentials.achievements.map((ach) => (
                      <li key={ach.title} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        <div>
                          <p className="font-semibold text-[var(--text-primary)]">
                            {ach.title} ·{" "}
                            <span className="font-medium text-[var(--accent)]">
                              {ach.organization}
                            </span>
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                            {ach.detail} ({ach.year})
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border-t border-[var(--border-hairline)] pt-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
                  <Languages
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{credentials.languagesTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-[1.6] text-[var(--text-primary)]">
                  {credentials.spokenLanguages
                    .map((lang) => `${lang.language} (${lang.proficiency})`)
                    .join(" · ")}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(42,230,223,0.40)] transition-colors hover:bg-[var(--accent-hover)] print:hidden cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{credentials.openCvButton}</span>
              </button>
            </div>
          </div>

          {/* Right Tab Content */}
          <motion.div
            ref={contentReveal.ref}
            {...contentReveal.revealProps}
            className="lg:col-span-8"
          >
            {/* Technical Stack */}
            <div
              className={
                activeTab === "stack"
                  ? "block"
                  : "hidden print:block print:mt-6"
              }
            >
              <h3 className="mb-3 hidden font-mono-tabular text-xs font-medium text-[var(--highlight)] print:block">
                {credentials.tabStack}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {credentials.skillGroups.map((group) => (
                  <div
                    key={group.category}
                    data-print-avoid-break
                    onMouseMove={spotlight.onMouseMove}
                    className={`rounded-2xl p-5 ${getGlassSurfaceClass("card", true)}`}
                  >
                    <div className="flex items-center gap-2.5 border-b border-[var(--border-hairline)] pb-3">
                      <span className="glass-chip inline-flex h-8 w-8 items-center justify-center rounded-lg">
                        {categoryIcons[group.iconKey]}
                      </span>
                      <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                        {group.category}
                      </h3>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.detailedItems.map((skill) => {
                        const dots = getSkillProficiencyDots(skill.level);
                        const levelText =
                          credentials.proficiencyLabels[skill.level];
                        return (
                          <div
                            key={skill.name}
                            tabIndex={0}
                            title={`${skill.name} — ${levelText}: ${skill.context}`}
                            className="glass-chip group/chip relative inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] focus-visible:border-[var(--accent)]"
                          >
                            <span>{skill.name}</span>
                            <span
                              className="inline-flex items-center gap-0.5"
                              aria-label={`${levelText}`}
                            >
                              {[1, 2, 3].map((dot) => (
                                <span
                                  key={dot}
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    dot <= dots
                                      ? "bg-[var(--accent)]"
                                      : "bg-[var(--border-strong)]"
                                  }`}
                                />
                              ))}
                            </span>

                            <span
                              role="tooltip"
                              className="pointer-events-none invisible absolute bottom-full left-1/2 z-30 mb-2 w-48 -translate-x-1/2 rounded-lg border border-[var(--glass-border-strong)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--text-secondary)] opacity-0 shadow-lg transition-[opacity,visibility] duration-150 group-hover/chip:visible group-hover/chip:opacity-100 group-focus-visible/chip:visible group-focus-visible/chip:opacity-100 print:hidden"
                            >
                              <strong className="block font-semibold text-[var(--accent)]">
                                {levelText}
                              </strong>
                              <span>{skill.context}</span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Vertical Timeline */}
            <div
              className={
                activeTab === "education"
                  ? "block"
                  : "hidden print:block print:mt-6"
              }
            >
              <h3 className="mb-3 hidden font-mono-tabular text-xs font-medium text-[var(--highlight)] print:block">
                {credentials.tabEducation}
              </h3>
              <ol className="relative ml-4 space-y-5 border-l border-[var(--border-hairline)] pl-8">
                {credentials.education.map((item) => (
                  <li
                    key={item.degree}
                    data-print-avoid-break
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="glass-chip absolute -left-[50.5px] top-4 flex h-9 w-9 items-center justify-center rounded-xl text-[var(--accent)] shadow-xs"
                    >
                      <GraduationCap className="h-4 w-4" />
                    </span>

                    <div
                      onMouseMove={spotlight.onMouseMove}
                      className={`rounded-2xl p-5 ${getGlassSurfaceClass("card", true)}`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                          {item.period}
                        </span>
                        <span className="font-mono-tabular text-xs font-medium text-[var(--highlight)]">
                          {item.metricValue}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold tracking-tight text-[var(--text-primary)] md:text-lg">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                        {item.institution} · {item.boardOrLocation}
                      </p>
                      <p className="mt-2.5 text-xs leading-[1.6] text-[var(--text-muted)]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Verified Certifications Grid */}
            <div
              className={
                activeTab === "certifications"
                  ? "block"
                  : "hidden print:block print:mt-6"
              }
            >
              <h3 className="mb-3 hidden font-mono-tabular text-xs font-medium text-[var(--highlight)] print:block">
                {credentials.tabCertifications}
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {credentials.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    data-print-avoid-break
                    onMouseMove={spotlight.onMouseMove}
                    className={`flex h-full flex-col justify-between rounded-2xl p-5 ${getGlassSurfaceClass("card", true)}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <IssuerMark issuer={cert.issuer} />
                        <span className="font-mono-tabular text-xs font-medium text-[var(--text-muted)]">
                          {cert.year}
                        </span>
                      </div>
                      <div className="mt-4">
                        <h4 className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-xs font-semibold text-[var(--accent)]">
                          {cert.issuer}
                        </p>
                        <p className="mt-1.5 text-xs leading-[1.6] text-[var(--text-secondary)]">
                          {cert.focus}
                        </p>
                      </div>
                    </div>

                    {(cert.credentialId || cert.credentialUrl) && (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3">
                        {cert.credentialId ? (
                          <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                            {credentials.certificateIdLabel}:{" "}
                            {cert.credentialId}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                            <Award
                              className="h-3 w-3 text-[var(--highlight)]"
                              aria-hidden="true"
                            />
                            <span>{cert.year}</span>
                          </span>
                        )}

                        {cert.credentialUrl && (
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)] print:hidden cursor-pointer"
                          >
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>{credentials.viewCertificate}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && selectedCert.credentialUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 dark:bg-black/72 md:p-8 print:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              ref={certDialogRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl text-[var(--text-primary)] shadow-2xl ${getGlassSurfaceClass("elevated")}`}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--surface-elevated)]/95 px-6 py-4">
                <div className="min-w-0">
                  <p className="font-mono-tabular text-[11px] font-medium text-[var(--highlight)]">
                    {selectedCert.issuer} · {selectedCert.year}
                  </p>
                  <h3
                    id="cert-modal-title"
                    className="truncate text-base font-bold text-[var(--text-primary)]"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedCert.credentialType === "pdf" && (
                    <a
                      href={selectedCert.credentialUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-contrast)] whitespace-nowrap transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>{credentials.openPdfCertificate}</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label={credentials.closeCertificateAria}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer ${getGlassSurfaceClass("chip")}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-5 md:p-6">
                {selectedCert.credentialType === "pdf" ? (
                  <div className="space-y-4">
                    <div className="h-[62vh] min-h-[380px] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-white">
                      <iframe
                        src={selectedCert.credentialUrl}
                        title={selectedCert.title}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-white">
                    <img
                      src={selectedCert.credentialUrl}
                      alt={selectedCert.title}
                      className="mx-auto max-h-[70vh] w-full object-contain"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
