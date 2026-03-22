import { useMagneticHover } from '../../hooks/useMagneticHover';
import './MagneticButton.css';

export default function MagneticButton({ children, className = '', onClick, type = 'button' }) {
  const { ref, handlers } = useMagneticHover(0.3);

  return (
    <button
      ref={ref}
      className={`magnetic-btn ${className}`}
      onClick={onClick}
      type={type}
      data-cursor="pointer"
      {...handlers}
    >
      <span className="magnetic-btn-text">{children}</span>
      <span className="magnetic-btn-bg" />
    </button>
  );
}
