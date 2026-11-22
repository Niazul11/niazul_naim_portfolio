import { useEffect, useState } from 'react';
import { getActiveSectionFromPositions, type SectionId } from '../utils/theme';

const SECTION_ORDER: SectionId[] = ['about', 'journey', 'work', 'credentials', 'contact'];

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('about');

  useEffect(() => {
    let rafId = 0;

    const measure = () => {
      const positions = SECTION_ORDER.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY,
        };
      });
      setActiveSection(getActiveSectionFromPositions(positions, 150));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    measure();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return activeSection;
}
