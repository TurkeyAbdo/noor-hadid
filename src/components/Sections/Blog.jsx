import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import RevealText from '../UI/RevealText';
import './Blog.css';

const blogImages = [
  'https://picsum.photos/600/400?random=40',
  'https://picsum.photos/600/400?random=41',
  'https://picsum.photos/600/400?random=42',
];

export default function Blog() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.05 });
  const items = t('blog.items');

  return (
    <section className="blog section" id="blog" ref={ref}>
      <div className={`container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className="blog-header">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('blog.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('blog.title')}</RevealText>
          </h2>
        </div>

        <div className="blog-grid">
          {Array.isArray(items) && items.map((item, i) => (
            <article
              key={i}
              className={`blog-card reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.2 + i * 0.12}s` }}
              data-cursor="pointer"
            >
              <div className="blog-card-image">
                <img src={blogImages[i]} alt={item.title} loading="lazy" />
                <div className="blog-card-overlay" />
              </div>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span className="blog-card-cat">{item.category}</span>
                  <span className="blog-card-date">{item.date}</span>
                </div>
                <h3 className="blog-card-title">{item.title}</h3>
                <p className="blog-card-excerpt">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
