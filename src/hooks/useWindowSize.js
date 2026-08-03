import { useState, useLayoutEffect } from 'react';

/**
 * Optimized Custom Hook for window dimension telemetry with requestAnimationFrame throttling
 */
export function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useLayoutEffect(() => {
    let animationFrameId = null;

    function updateSize() {
      if (animationFrameId) return;

      animationFrameId = window.requestAnimationFrame(() => {
        setSize({ width: window.innerWidth, height: window.innerHeight });
        animationFrameId = null;
      });
    }

    window.addEventListener('resize', updateSize, { passive: true });
    updateSize();

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  return size;
}

