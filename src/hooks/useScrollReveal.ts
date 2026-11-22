import { useEffect, useMemo, useRef, useState } from 'react';
import { getContentRevealMotion, shouldRevealFromObserver } from '../utils/motionPresets';

export interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  delayIndex?: number;
  duration?: number;
  disabled?: boolean;
}

function isReducedMotionActive(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  const prefersReduced =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const classReduced = document.documentElement.classList.contains('reduce-motion');
  return prefersReduced || classReduced;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const {
    threshold = 0.02,
    rootMargin = '60px 0px 60px 0px',
    once = true,
    delayIndex = 0,
    duration = 0.24,
    disabled = false,
  } = options;

  const ref = useRef<T | null>(null);
  const [isRevealed, setIsRevealed] = useState<boolean>(
    () => disabled || isReducedMotionActive()
  );

  useEffect(() => {
    if (disabled || isReducedMotionActive()) {
      setIsRevealed(true);
      return;
    }

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        setIsRevealed((prev) => {
          const next = shouldRevealFromObserver({
            isIntersecting: entry.isIntersecting,
            boundingTop: entry.boundingClientRect.top,
            alreadyRevealed: prev,
            once,
            disabled,
          });
          if (once && next) {
            observer.disconnect();
          }
          return next;
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    const handlePreferenceChange = () => {
      if (isReducedMotionActive()) {
        setIsRevealed(true);
        observer.disconnect();
      }
    };

    mediaQuery?.addEventListener?.('change', handlePreferenceChange);

    const classObserver = new MutationObserver(handlePreferenceChange);
    classObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      observer.disconnect();
      classObserver.disconnect();
      mediaQuery?.removeEventListener?.('change', handlePreferenceChange);
    };
  }, [disabled, once, rootMargin, threshold]);

  const revealProps = useMemo(
    () => ({
      'data-reveal-state': isRevealed ? ('revealed' as const) : ('pending' as const),
      ...getContentRevealMotion(isRevealed, delayIndex, duration),
    }),
    [delayIndex, duration, isRevealed]
  );

  return {
    ref,
    isRevealed,
    revealProps,
  };
}
