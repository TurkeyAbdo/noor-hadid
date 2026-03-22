import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import { useParallax } from '../../hooks/useParallax';
import RevealText from '../UI/RevealText';
import './About.css';

export default function About() {
  const { t, isRTL, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.1 });
  const imgParallax = useParallax(-0.1);

  return (
    <section className="about section" id="about" ref={ref}>
      <div className={`about-inner container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className={`about-image-col ${isRTL ? 'rtl' : ''}`}>
          <div className="about-image-frame">
            <div className="about-image-wrapper" ref={imgParallax.ref} style={imgParallax.style}>
              <img
                src="https://picsum.photos/600/800?random=10"
                alt="Noor Hadid"
                className={`about-image ${inView ? 'visible' : ''}`}
                loading="lazy"
              />
            </div>
            <div className={`about-image-border ${inView ? 'visible' : ''}`} />
          </div>
        </div>

        <div className="about-text-col">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('about.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('about.title')}</RevealText>
          </h2>

          {t('about.paragraphs').map((p, i) => (
            <p key={i} className={`about-paragraph reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: `${0.3 + i * 0.15}s` }}>
              {p}
            </p>
          ))}

          <div className={`about-signature reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.8s' }}>
            <span className="about-sig-name">{t('about.signature')}</span>
            <span className="about-sig-role">{t('about.role')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
