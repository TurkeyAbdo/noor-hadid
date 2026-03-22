import { useEffect, useState, useRef } from 'react';
import { useLang } from '../../context/LanguageContext';
import { useParallax } from '../../hooks/useParallax';
import { RevealWords } from '../UI/RevealText';
import MagneticButton from '../UI/MagneticButton';
import './Hero.css';

export default function Hero() {
  const { t, isTransitioning } = useLang();
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState('');
  const typingRef = useRef(null);

  const layer1 = useParallax(-0.15);
  const layer2 = useParallax(-0.08);
  const layer3 = useParallax(0.05);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Typing effect for tagline
  useEffect(() => {
    if (!started) return;
    const text = t('hero.tagline');
    setTyped('');
    let i = 0;
    clearInterval(typingRef.current);
    typingRef.current = setInterval(() => {
      i++;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(typingRef.current);
    }, 50);
    return () => clearInterval(typingRef.current);
  }, [started, t]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      {/* Parallax decorative layers */}
      <div className="hero-layer" ref={layer1.ref} style={layer1.style}>
        <div className="hero-shape hero-shape-1" />
      </div>
      <div className="hero-layer" ref={layer2.ref} style={layer2.style}>
        <div className="hero-shape hero-shape-2" />
      </div>
      <div className="hero-layer" ref={layer3.ref} style={layer3.style}>
        <div className="hero-shape hero-shape-3" />
      </div>

      {/* Gold arc decoration */}
      <div className="hero-arc" />

      <div className={`hero-content container ${isTransitioning ? 'transitioning' : ''}`}>
        <p className={`hero-greeting ${started ? 'visible' : ''}`}>
          {t('hero.greeting')}
        </p>

        <h1 className={`hero-name ${started ? 'visible' : ''}`}>
          <RevealWords text={t('hero.name')} />
        </h1>

        <div className="hero-line-wrap">
          <div className={`hero-line ${started ? 'visible' : ''}`} />
        </div>

        <p className={`hero-tagline ${started ? 'visible' : ''}`}>
          {typed}<span className="hero-cursor">|</span>
        </p>

        <p className={`hero-desc ${started ? 'visible' : ''}`}>
          {t('hero.description')}
        </p>

        <div className={`hero-cta ${started ? 'visible' : ''}`}>
          <MagneticButton onClick={scrollToAbout}>
            {t('hero.cta')}
          </MagneticButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <span className="hero-scroll-text">{t('hero.scroll')}</span>
        <div className="hero-scroll-line">
          <div className="hero-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
