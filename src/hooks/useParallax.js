import { useRef, useEffect, useState } from 'react';

export function useParallax(speed = 0.2) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const rafId = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const update = () => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const windowH = window.innerHeight;
      const center = rect.top + rect.height / 2 - windowH / 2;
      setOffset(center * speed);

      rafId.current = requestAnimationFrame(update);
    };

    rafId.current = requestAnimationFrame(update);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [speed]);

  return { ref, offset, style: { transform: `translateY(${offset}px)` } };
}
