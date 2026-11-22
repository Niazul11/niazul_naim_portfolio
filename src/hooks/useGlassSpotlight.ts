import { useEffect, useRef, type MouseEvent } from 'react';
import { computePointerSpotlight } from '../utils/uiClasses';

export function useGlassSpotlight() {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const onMouseMove = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget;
    const { clientX, clientY } = event;
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = target.getBoundingClientRect();
      const { xPercent, yPercent } = computePointerSpotlight(
        clientX,
        clientY,
        rect
      );
      target.style.setProperty('--spot-x', `${xPercent}%`);
      target.style.setProperty('--spot-y', `${yPercent}%`);
    });
  };

  return { onMouseMove };
}
