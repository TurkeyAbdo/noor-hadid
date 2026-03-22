import { useState, useEffect, useRef } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const rafId = useRef(null);
  const current = useRef(0);

  useEffect(() => {
    let target = 0;

    const update = () => {
      target = window.scrollY;
      current.current += (target - current.current) * 0.1;
      setScrollY(current.current);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(current.current / docHeight, 1));
      }

      rafId.current = requestAnimationFrame(update);
    };

    rafId.current = requestAnimationFrame(update);

    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return { progress, scrollY };
}
