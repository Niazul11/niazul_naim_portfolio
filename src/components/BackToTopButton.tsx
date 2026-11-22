import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getLocalizedPortfolio, type AppLanguage } from '../data/localization';
import { calculateScrollProgress, shouldShowBackToTop } from '../utils/scrollProgress';
import { getGlassSurfaceClass } from '../utils/uiClasses';

interface BackToTopButtonProps {
  language: AppLanguage;
  reducedMotion: boolean;
  hidden?: boolean;
}

export function BackToTopButton({
  language,
  reducedMotion,
  hidden = false,
}: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const label = getLocalizedPortfolio(language).nav.backToTopLabel;

  useEffect(() => {
    let rafId = 0;

    const updateState = () => {
      const scrollY = window.scrollY;
      setVisible(shouldShowBackToTop(scrollY, 400));
      setProgress(
        calculateScrollProgress(
          scrollY,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      );
    };

    const handleScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateState();
      });
    };

    updateState();
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReduced =
      reducedMotion ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  // Circle progress SVG ring constants
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          key="back-to-top"
          type="button"
          data-testid="back-to-top"
          onClick={handleScrollToTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 10 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={`fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-primary)] transition-transform duration-150 hover:scale-105 hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] print:hidden cursor-pointer ${getGlassSurfaceClass('elevated')}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          >
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="2.25"
            />
            <circle
              cx="22"
              cy="22"
              r={radius}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
