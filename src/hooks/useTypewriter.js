import { useEffect, useState } from 'react';

/**
 * Types out a string character by character after an optional initial delay.
 */
export function useTypewriter(text, speed = 115, startDelay = 350) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let timerId;
    let cancelled = false;

    setVisibleCount(0);

    const step = (nextCount) => {
      if (cancelled) return;
      setVisibleCount(nextCount);
      if (nextCount < text.length) {
        timerId = window.setTimeout(() => step(nextCount + 1), speed);
      }
    };

    timerId = window.setTimeout(() => step(1), startDelay);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [text, speed, startDelay]);

  return {
    displayText: text.slice(0, visibleCount),
    isComplete: visibleCount >= text.length,
  };
}
