import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import TiltImage from '../UI/TiltImage';
import RevealText from '../UI/RevealText';
import './Portfolio.css';

const images = [
  'https://picsum.photos/800/600?random=20',
  'https://picsum.photos/800/1000?random=21',
  'https://picsum.photos/800/600?random=22',
  'https://picsum.photos/800/1000?random=23',
  'https://picsum.photos/800/600?random=24',
  'https://picsum.photos/800/600?random=25',
];

export default function Portfolio() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.05 });
  const items = t('portfolio.items');

  return (
    <section className="portfolio section" id="portfolio" ref={ref}>
      <div className={`container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className="portfolio-header">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('portfolio.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('portfolio.title')}</RevealText>
          </h2>
          <p className={`section-subtitle reveal ${inView ? 'visible' : ''} stagger-2`}>
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="portfolio-grid">
          {Array.isArray(items) && items.map((item, i) => (
            <div
              key={i}
              className={`portfolio-item portfolio-item-${i + 1} reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.2 + i * 0.12}s` }}
            >
              <TiltImage src={images[i]} alt={item.title} className="portfolio-image" />
              <div className="portfolio-overlay">
                <span className="portfolio-cat">{item.category}</span>
                <h3 className="portfolio-title">{item.title}</h3>
                <span className="portfolio-location">{item.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
