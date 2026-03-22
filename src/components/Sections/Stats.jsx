import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import AnimatedCounter from '../UI/AnimatedCounter';
import './Stats.css';

export default function Stats() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.2 });
  const items = t('stats.items');

  return (
    <section className="stats section" ref={ref}>
      <div className="stats-bg">
        <img
          src="https://picsum.photos/1600/600?random=30"
          alt=""
          loading="lazy"
        />
      </div>
      <div className={`stats-inner container ${isTransitioning ? 'transitioning' : ''}`}>
        {Array.isArray(items) && items.map((item, i) => (
          <div
            key={i}
            className={`stats-item reveal ${inView ? 'visible' : ''}`}
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            <AnimatedCounter
              number={item.number}
              suffix={item.suffix}
              label={item.label}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
