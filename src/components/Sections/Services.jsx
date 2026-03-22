import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import GlassCard from '../UI/GlassCard';
import RevealText from '../UI/RevealText';
import './Services.css';

export default function Services() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.05 });

  const items = t('services.items');

  return (
    <section className="services section" id="services" ref={ref}>
      <div className={`container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className="services-header">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('services.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('services.title')}</RevealText>
          </h2>
          <p className={`section-subtitle reveal ${inView ? 'visible' : ''} stagger-2`}>
            {t('services.subtitle')}
          </p>
        </div>

        <div className="services-grid">
          {Array.isArray(items) && items.map((item, i) => (
            <div
              key={i}
              className={`reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
            >
              <GlassCard className="service-card">
                <span className="service-icon">{item.icon}</span>
                <h3 className="service-title">{item.title}</h3>
                <p className="service-desc">{item.description}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
