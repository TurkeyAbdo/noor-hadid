import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import GlassCard from '../UI/GlassCard';
import RevealText from '../UI/RevealText';
import './Testimonials.css';

export default function Testimonials() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.05 });
  const items = t('testimonials.items');

  return (
    <section className="testimonials section" id="testimonials" ref={ref}>
      <div className={`container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className="testimonials-header">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('testimonials.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('testimonials.title')}</RevealText>
          </h2>
        </div>

        <div className="testimonials-track">
          {Array.isArray(items) && items.map((item, i) => (
            <div
              key={i}
              className={`reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.2 + i * 0.12}s` }}
            >
              <GlassCard className="testimonial-card">
                <span className="testimonial-quote-mark">&ldquo;</span>
                <p className="testimonial-text">{item.quote}</p>
                <div className="testimonial-divider" />
                <div className="testimonial-author">
                  <span className="testimonial-name">{item.name}</span>
                  <span className="testimonial-role">{item.role}</span>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
