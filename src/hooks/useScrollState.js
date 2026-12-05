import { useEffect, useState } from 'react';

/**
 * Tracks window scroll progress, sticky-header state, back-to-top visibility,
 * and the currently active section ID for navigation highlighting.
 */
export function useScrollState(sectionIds) {
  const [scrollState, setScrollState] = useState({
    activeSection: sectionIds[0] || 'home',
    scrollProgress: 0,
    isScrolled: false,
    showBackToTop: false,
  });

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      let currentSection = sectionIds[0] || 'home';
      const viewportMarker = scrollY + window.innerHeight * 0.35;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (viewportMarker >= element.offsetTop) {
          currentSection = id;
        }
      }

      // Ensure bottom of page highlights the last section (Contact)
      if (docHeight > 0 && scrollY >= docHeight - 24 && sectionIds.length > 0) {
        currentSection = sectionIds[sectionIds.length - 1];
      }

      setScrollState({
        activeSection: currentSection,
        scrollProgress: progress,
        isScrolled: scrollY > 36,
        showBackToTop: scrollY > 420,
      });
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return scrollState;
}
