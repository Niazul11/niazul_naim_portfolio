import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  Layout,
  Mail,
  MapPin,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import type { StatMetric } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';
import { useGlassSpotlight } from '../hooks/useGlassSpotlight';
import { splitWelcomeWords } from '../utils/portfolioFilters';
import { computeMagneticTilt, computePointerSpotlight, getGlassSurfaceClass } from '../utils/uiClasses';
import { GitHubMark, LinkedInMark } from './BrandLogo';
import { PortraitImage } from './PortraitImage';

interface HeroSectionProps {
  language: AppLanguage;
  reducedMotion: boolean;
}

function AnimatedStatCard({
  stat,
  index,
  reducedMotion,
}: {
  stat: StatMetric;
  index: number;
  reducedMotion: boolean;
}) {
  const count = useCountUp(stat.numericTarget, !stat.staticDisplay, 420, reducedMotion);
  const displayValue = stat.staticDisplay
    ? stat.staticDisplay
    : `${stat.prefix ?? ''}${
        stat.decimals > 0 ? count.toFixed(stat.decimals) : Math.round(count)
      }${stat.suffix}`;
  const isTeal = index % 2 === 0;

  return (
    <div className="group relative flex flex-col justify-center overflow-hidden px-4 py-3.5 text-center transition-colors duration-200 hover:bg-[var(--accent-subtle)]/35 sm:text-left">
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${
          isTeal
            ? 'bg-gradient-to-r from-[var(--accent)] to-[var(--highlight)]'
            : 'bg-gradient-to-r from-[var(--highlight)] to-[var(--accent)]'
        }`}
      />
      <p
        className={`font-mono-tabular text-2xl font-bold tracking-tight transition-colors duration-200 md:text-3xl ${
          isTeal ? 'text-[var(--accent)]' : 'text-[var(--highlight)]'
        }`}
      >
        {displayValue}
      </p>
      <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] sm:justify-start">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full opacity-75 transition-opacity group-hover:opacity-100 ${
            isTeal ? 'bg-[var(--accent)]' : 'bg-[var(--highlight)]'
          }`}
        />
        <span>{stat.label}</span>
      </p>
    </div>
  );
}

export function HeroSection({
  language,
  reducedMotion,
}: HeroSectionProps) {
  const { hero } = getLocalizedPortfolio(language);
  const { profile } = hero;
  const spotlight = useGlassSpotlight();

  const welcomeWords = useMemo(
    () => splitWelcomeWords(hero.welcomeGreeting),
    [hero.welcomeGreeting]
  );

  const [visibleWords, setVisibleWords] = useState<number>(welcomeWords.length);
  const [welcomeCycle, setWelcomeCycle] = useState<number>(0);
  const [roleIndex, setRoleIndex] = useState<number>(0);

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroRafRef = useRef<number>(0);
  const tiltRafRef = useRef<number>(0);

  // Calm continuous looping word-by-word reveal for centered "Hello, welcome to my portfolio."
  useEffect(() => {
    if (reducedMotion) {
      setVisibleWords(welcomeWords.length);
      return;
    }

    let cancelled = false;
    let stepTimer = 0;

    const runCycle = () => {
      if (cancelled) return;
      let count = 1;
      setVisibleWords(1);
      setWelcomeCycle((c) => c + 1);

      const advance = () => {
        if (cancelled) return;
        if (count < welcomeWords.length) {
          count += 1;
          setVisibleWords(count);
          stepTimer = window.setTimeout(advance, 380);
        } else {
          // Hold complete greeting visibly before restarting word-by-word loop
          stepTimer = window.setTimeout(runCycle, 3400);
        }
      };

      stepTimer = window.setTimeout(advance, 380);
    };

    runCycle();
    return () => {
      cancelled = true;
      window.clearTimeout(stepTimer);
    };
  }, [welcomeWords, reducedMotion]);

  // Smooth whole-phrase transition between Full-Stack Developer and Frontend Developer
  useEffect(() => {
    setRoleIndex(0);
    if (reducedMotion || hero.rotatingRoles.length <= 1) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % hero.rotatingRoles.length);
    }, 3300);
    return () => window.clearInterval(id);
  }, [hero.rotatingRoles, reducedMotion]);

  useEffect(() => {
    return () => {
      if (heroRafRef.current) window.cancelAnimationFrame(heroRafRef.current);
      if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const target = heroSectionRef.current;
    if (!target) return;
    const { clientX, clientY } = event;
    if (heroRafRef.current) window.cancelAnimationFrame(heroRafRef.current);
    heroRafRef.current = window.requestAnimationFrame(() => {
      heroRafRef.current = 0;
      const rect = target.getBoundingClientRect();
      const { xPercent, yPercent } = computePointerSpotlight(clientX, clientY, rect);
      target.style.setProperty('--hero-mx', `${xPercent}%`);
      target.style.setProperty('--hero-my', `${yPercent}%`);
    });
  };

  const handlePortraitMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const target = event.currentTarget;
    const { clientX, clientY } = event;
    if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = window.requestAnimationFrame(() => {
      tiltRafRef.current = 0;
      const rect = target.getBoundingClientRect();
      const { rotateX, rotateY } = computeMagneticTilt(clientX, clientY, rect, 4.5);
      target.style.setProperty('--tilt-x', `${rotateX}deg`);
      target.style.setProperty('--tilt-y', `${rotateY}deg`);
    });
  };

  const handlePortraitMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    if (tiltRafRef.current) {
      window.cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = 0;
    }
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  const featureIcons = {
    frontend: <Layout className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
    fullstack: <Database className="h-5 w-5 text-[var(--highlight)]" aria-hidden="true" />,
    simulation: <Cpu className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />,
  };

  return (
    <section
      id="about"
      ref={heroSectionRef}
      onMouseMove={handleHeroMouseMove}
      className="relative overflow-hidden bg-glass-mesh-about"
    >
      {/* Low-opacity architectural dot-grid + cursor prism glow */}
      <div
        aria-hidden="true"
        className="bg-hero-dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)] print:hidden"
      />
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="hero-cursor-glow pointer-events-none absolute inset-0 hidden md:block print:hidden"
        />
      )}

      <div className="relative mx-auto max-w-6xl px-6 pt-8 pb-14 md:px-10 md:pt-10 md:pb-16">
        {/* Centered Larger Continuous Word-by-Word Welcome Intro with Color Transition */}
        <div className="mb-8 flex justify-center md:mb-10">
          <div className="glass-panel inline-flex min-h-[3.1rem] items-center justify-center rounded-2xl px-5 py-2.5 sm:px-7">
            <p
              aria-label={hero.welcomeGreeting}
              className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center font-heading text-base font-semibold tracking-tight sm:text-xl md:text-[1.4rem]"
            >
              <span className="font-mono-tabular text-[var(--accent)]" aria-hidden="true">
                &gt;
              </span>
              {welcomeWords.slice(0, visibleWords).map((word, idx) => (
                <motion.span
                  key={`${language}-${welcomeCycle}-${idx}`}
                  initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={idx === 0 ? 'welcome-gradient-text font-bold' : 'welcome-gradient-text'}
                >
                  {word}
                </motion.span>
              ))}
              <span
                aria-hidden="true"
                className="animate-terminal-cursor ml-0.5 inline-block h-5 w-[2.5px] rounded-full bg-[var(--accent)] sm:h-6"
              />
            </p>
          </div>
        </div>

        {/* Split Hero Row — Immediate Zero-Latency First Paint */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Concise Editorial Hierarchy */}
          <div className="lg:col-span-7">
            {/* Live availability indicator */}
            <div className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                {!reducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{hero.availabilityLabel}</span>
            </div>

            <h1
              className="mt-4 text-[clamp(2.25rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)]"
              style={{ textWrap: 'balance' }}
            >
              {profile.fullName}
            </h1>

            {/* Smooth Unified Role Switcher (Full-Stack Developer <-> Frontend Developer) */}
            <div className="mt-2.5 flex min-h-[2rem] items-center text-lg font-semibold tracking-[-0.015em] md:text-xl">
              <div className="inline-grid items-center">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={`${language}-role-${roleIndex}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className={`col-start-1 row-start-1 inline-flex items-center whitespace-nowrap transition-colors duration-500 ${
                      roleIndex % 2 === 0 ? 'text-[var(--accent)]' : 'text-[var(--highlight)]'
                    }`}
                  >
                    {hero.rotatingRoles[roleIndex] ?? profile.role}
                  </motion.span>
                </AnimatePresence>
              </div>
              <motion.span
                layout={!reducedMotion}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className={`animate-terminal-cursor ml-1.5 inline-block h-5 w-[2.5px] rounded-full transition-colors duration-500 ${
                  roleIndex % 2 === 0 ? 'bg-[var(--accent)]' : 'bg-[var(--highlight)]'
                }`}
              />
            </div>

            <p
              className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.7] text-[var(--text-secondary)]"
              style={{ textWrap: 'pretty' }}
            >
              {profile.headlineTagline}
            </p>

            {/* Clean Academic Credential & Location Line */}
            <p className="mt-3.5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
              <span>{hero.universityName}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </p>

            {/* Primary CTA + Secondary Contact CTA + Frosted Social Icon Squares + Quick Jump */}
            <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] whitespace-nowrap shrink-0 shadow-[0_10px_22px_-8px_rgba(0,125,130,0.45)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                <span>{hero.exploreWorkCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:text-[var(--accent)] ${getGlassSurfaceClass('panel', true)}`}
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{hero.contactCta}</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title={`GitHub / ${profile.githubHandle}`}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] ${getGlassSurfaceClass('panel', true)}`}
                >
                  <GitHubMark className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={hero.linkedinLabel}
                  title={hero.linkedinLabel}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] ${getGlassSurfaceClass('panel', true)}`}
                >
                  <LinkedInMark className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={hero.emailLabel}
                  title={profile.email}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--accent)] ${getGlassSurfaceClass('panel', true)}`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Magnetic Portrait with Diamond Halo */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={handlePortraitMouseLeave}
              className="portrait-tilt-frame relative w-full max-w-[320px] sm:max-w-[350px]"
            >
              {/* Diamond Crystalline Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-[var(--diamond-glow)]/25 via-[var(--highlight)]/18 to-transparent blur-xl"
              />

              <div className="glass-card relative rounded-3xl p-1.5">
                <div className="overflow-hidden rounded-[calc(1.5rem-6px)] bg-[var(--surface-elevated)] aspect-[4/5]">
                  <PortraitImage className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Metrics Strip with Subtle Prism Color Accent */}
        <div
          className={`relative mt-10 overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--accent-subtle)]/40 via-transparent to-[var(--highlight-subtle)]/40 ${getGlassSurfaceClass('card')}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none h-[2px] w-full bg-gradient-to-r from-[var(--accent)]/60 via-[var(--highlight)]/55 to-[var(--accent)]/60 opacity-75"
          />
          <div className="grid grid-cols-2 divide-y divide-[var(--border-hairline)] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {hero.stats.map((stat, idx) => (
              <AnimatedStatCard
                key={stat.id}
                stat={stat}
                index={idx}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>

        {/* Clean Row of 3 Highlighted Focus Cards with Tinted Glass Accent */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {hero.focusAreas.map((area, idx) => {
            const useHighlight = idx === 1;
            return (
              <div
                key={area.id}
                onMouseMove={spotlight.onMouseMove}
                className={`group relative overflow-hidden rounded-2xl p-5 hover:-translate-y-0.5 ${
                  useHighlight
                    ? 'bg-gradient-to-br from-[var(--highlight-subtle)]/55 via-transparent to-[var(--accent-subtle)]/20'
                    : 'bg-gradient-to-br from-[var(--accent-subtle)]/55 via-transparent to-[var(--highlight-subtle)]/20'
                } ${getGlassSurfaceClass('card', true)}`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity duration-200 group-hover:opacity-100 ${
                    useHighlight
                      ? 'bg-gradient-to-r from-[var(--highlight)] via-[var(--accent)] to-transparent'
                      : 'bg-gradient-to-r from-[var(--accent)] via-[var(--highlight)] to-transparent'
                  }`}
                />
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
                      useHighlight
                        ? 'border-[var(--highlight)]/30 bg-[var(--highlight-subtle)]'
                        : 'border-[var(--glass-border-strong)] bg-[var(--accent-subtle)]'
                    }`}
                  >
                    {featureIcons[area.id]}
                  </span>
                  <div>
                    <p
                      className={`font-mono-tabular text-[11px] font-semibold tracking-wide ${
                        useHighlight ? 'text-[var(--highlight)]' : 'text-[var(--accent)]'
                      }`}
                    >
                      {area.label}
                    </p>
                    <h2 className="mt-0.5 text-sm font-bold tracking-tight text-[var(--text-primary)]">
                      {area.title}
                    </h2>
                  </div>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
                  {area.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
