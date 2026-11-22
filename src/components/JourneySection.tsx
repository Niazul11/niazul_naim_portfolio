import { Compass, Cpu, FlaskConical, Layers, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { useGlassSpotlight } from '../hooks/useGlassSpotlight';
import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  ENTRY_VIEWPORT,
  SECTION_HEADER_INITIAL,
  SECTION_HEADER_VISIBLE,
  getStaggerTransition,
} from '../utils/motionPresets';
import { getGlassSurfaceClass } from '../utils/uiClasses';

interface JourneySectionProps {
  language: AppLanguage;
  asPage?: boolean;
}

export function JourneySection({ language, asPage = false }: JourneySectionProps) {
  const { journey } = getLocalizedPortfolio(language);
  const timelineReveal = useScrollReveal<HTMLDivElement>({ delayIndex: 1 });
  const learningReveal = useScrollReveal<HTMLDivElement>({ delayIndex: 2 });
  const spotlight = useGlassSpotlight();

  const typeIcons = {
    research: <FlaskConical className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />,
    engineering: <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />,
    simulation: <Cpu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />,
    community: <Users className="h-4 w-4 text-[var(--highlight)]" aria-hidden="true" />,
  };

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-glass-mesh-journey py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={SECTION_HEADER_INITIAL}
          whileInView={SECTION_HEADER_VISIBLE}
          viewport={ENTRY_VIEWPORT}
          transition={getStaggerTransition(0)}
          className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-6 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-3">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.06em] text-[var(--accent)]">
              {journey.sectionLabel}
            </p>
          </div>
          <div className="lg:col-span-9">
            {asPage ? (
              <h1
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {journey.heading}
              </h1>
            ) : (
              <h2
                className="text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] md:text-[2.25rem]"
                style={{ textWrap: 'balance' }}
              >
                {journey.heading}
              </h2>
            )}
            <p
              className="mt-2 max-w-[60ch] text-[15px] leading-[1.65] text-[var(--text-secondary)]"
              style={{ textWrap: 'pretty' }}
            >
              {journey.subheading}
            </p>
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <motion.div
          ref={timelineReveal.ref}
          {...timelineReveal.revealProps}
          className="relative mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-3">
            <div className={`rounded-2xl p-5 lg:sticky lg:top-24 ${getGlassSurfaceClass('panel', true)}`}>
              <div className="flex items-center gap-2 text-xs font-bold tracking-tight text-[var(--text-primary)]">
                <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{journey.summaryCardTitle}</span>
              </div>
              <ul className="mt-3 space-y-2.5 border-t border-[var(--border-hairline)] pt-3 text-xs leading-[1.6] text-[var(--text-secondary)]">
                {journey.summaryHighlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-9">
            <ol className="relative ml-4 space-y-4 border-l border-[var(--border-hairline)] pl-7">
              {journey.items.map((item) => (
                <li key={item.id} data-print-avoid-break className="relative">
                  <span
                    aria-hidden="true"
                    className="glass-chip absolute -left-[46.5px] top-4 flex h-9 w-9 items-center justify-center rounded-xl shadow-xs"
                  >
                    {typeIcons[item.type]}
                  </span>

                  <div
                    onMouseMove={spotlight.onMouseMove}
                    className={`rounded-2xl p-5 hover:-translate-y-0.5 ${getGlassSurfaceClass('card', true)}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                        {item.period}
                      </span>
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {item.organization}
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base font-bold tracking-tight text-[var(--text-primary)] md:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-[1.6] text-[var(--text-secondary)]">
                      {item.summary}
                    </p>

                    <p className="mt-3 font-mono-tabular text-[11px] font-medium text-[var(--text-muted)]">
                      {item.tags.join(' · ')}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        {/* Compact Exploring Strip */}
        <motion.div
          ref={learningReveal.ref}
          {...learningReveal.revealProps}
          className={`mt-8 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${getGlassSurfaceClass('panel', true)}`}
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-primary)] shrink-0">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{journey.learningHeading}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {journey.learningItems.map((topic) => (
              <span
                key={topic}
                className="glass-chip rounded-lg px-2.5 py-1 font-mono-tabular text-xs font-medium text-[var(--text-secondary)]"
              >
                {topic}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
