import { useEffect, useState } from 'react';

export function useCountUp(
  target: number,
  enabled: boolean,
  durationMs = 420,
  reducedMotion = false
): number {
  const initialStart = reducedMotion ? target : Math.max(1, Math.floor(target * 0.5));
  const [value, setValue] = useState(initialStart);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      reducedMotion ||
      (typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (prefersReduced) {
      setValue(target);
      return;
    }

    const startValue = Math.max(1, Math.floor(target * 0.5));
    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(startValue + (target - startValue) * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, enabled, durationMs, reducedMotion]);

  return value;
}
