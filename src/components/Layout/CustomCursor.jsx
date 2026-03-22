import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const outer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if ('ontouchstart' in window) return;

    const handleMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
      if (innerRef.current) {
        innerRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor="pointer"], input, textarea, select');
      setIsHovering(!!target);
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    let rafId;
    const updateOuter = () => {
      outer.current.x += (pos.current.x - outer.current.x) * 0.08;
      outer.current.y += (pos.current.y - outer.current.y) * 0.08;
      if (outerRef.current) {
        outerRef.current.style.transform = `translate(${outer.current.x}px, ${outer.current.y}px)`;
      }
      rafId = requestAnimationFrame(updateOuter);
    };

    document.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(updateOuter);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if ('ontouchstart' in window) return null;

  return (
    <>
      <div
        ref={outerRef}
        className={`cursor-outer ${isHovering ? 'hovering' : ''} ${isVisible ? 'visible' : ''}`}
      />
      <div
        ref={innerRef}
        className={`cursor-inner ${isHovering ? 'hovering' : ''} ${isVisible ? 'visible' : ''}`}
      />
    </>
  );
}
