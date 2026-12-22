import { useEffect, useState } from 'react';

function detectDeviceState(): { isMobile: boolean; isPortrait: boolean } {
  if (typeof window === 'undefined') return { isMobile: false, isPortrait: false };
  const w = window.innerWidth;
  const h = window.innerHeight;
  const hasCoarsePrimary =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const hasFinePrimary =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
  const hasTouchNoFine =
    typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0 && !hasFinePrimary;
  const isTouchDevice = hasCoarsePrimary || hasTouchNoFine;
  const isMobile = isTouchDevice
    ? Math.min(w, h) <= 1050 || w <= 1366
    : w < 640 || (h <= 480 && w < 960);
  const isPortrait = h > w;
  return { isMobile, isPortrait };
}

export function useDeviceType(): { isMobile: boolean; isPortrait: boolean } {
  const [state, setState] = useState<{ isMobile: boolean; isPortrait: boolean }>(() =>
    detectDeviceState(),
  );

  useEffect(() => {
    const onResize = () => {
      const next = detectDeviceState();
      setState((prev) =>
        prev.isMobile !== next.isMobile || prev.isPortrait !== next.isPortrait ? next : prev,
      );
    };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  return state;
}
