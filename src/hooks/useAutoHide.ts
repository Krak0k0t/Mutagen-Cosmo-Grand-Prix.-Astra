import { useCallback, useEffect, useRef, useState } from 'react';

export function useAutoHide(delayMs = 1600) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const trigger = useCallback(() => {
    setVisible(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setVisible(false);
      timerRef.current = null;
    }, delayMs);
  }, [delayMs]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { visible, trigger };
}
