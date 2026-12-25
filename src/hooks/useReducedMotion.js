import { useEffect, useState } from 'react';

/**
 * Tracks whether the user prefers reduced motion—either from their OS setting
 * or from the manual Reduced Motion toggle in the Navbar.
 */
export function useReducedMotion() {
  const [systemPrefersReduced, setSystemPrefersReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [manualReduced, setManualReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setSystemPrefersReduced(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const reducedMotion = systemPrefersReduced || manualReduced;

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  return {
    reducedMotion,
    manualReduced,
    toggleReducedMotion: () => setManualReduced((prev) => !prev),
  };
}
