import { useInView } from '../../hooks/useInView';
import { useCountUp } from '../../hooks/useCountUp';
import './AnimatedCounter.css';

export default function AnimatedCounter({ number, suffix = '', label }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const count = useCountUp(number, 2000, inView);

  return (
    <div ref={ref} className="counter">
      <span className="counter-number">
        {count}{suffix}
      </span>
      <span className="counter-label">{label}</span>
    </div>
  );
}
