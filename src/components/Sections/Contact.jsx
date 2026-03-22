import { useState } from 'react';
import { useLang } from '../../context/LanguageContext';
import { useInView } from '../../hooks/useInView';
import MagneticButton from '../UI/MagneticButton';
import RevealText from '../UI/RevealText';
import './Contact.css';

export default function Contact() {
  const { t, isTransitioning } = useLang();
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [focused, setFocused] = useState({});

  const handleFocus = (field) => setFocused(prev => ({ ...prev, [field]: true }));
  const handleBlur = (field, value) => {
    if (!value) setFocused(prev => ({ ...prev, [field]: false }));
  };

  const fields = [
    { name: 'name', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'tel' },
  ];

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className={`contact-inner container ${isTransitioning ? 'transitioning' : ''}`}>
        <div className="contact-info">
          <span className={`section-label reveal ${inView ? 'visible' : ''}`}>
            {t('contact.label')}
          </span>
          <div className={`gold-line reveal ${inView ? 'visible' : ''} stagger-1`} />
          <h2 className="section-title">
            <RevealText delay={0.2}>{t('contact.title')}</RevealText>
          </h2>
          <p className={`section-subtitle reveal ${inView ? 'visible' : ''} stagger-2`}>
            {t('contact.subtitle')}
          </p>

          <div className={`contact-details reveal ${inView ? 'visible' : ''} stagger-3`}>
            <a href={`mailto:${t('contact.info.email')}`} className="contact-link" data-cursor="pointer">
              {t('contact.info.email')}
            </a>
            <a href={`tel:${t('contact.info.phone')}`} className="contact-link" data-cursor="pointer">
              {t('contact.info.phone')}
            </a>
            <div className="contact-locations">
              {t('contact.info.locations').map((loc, i) => (
                <span key={i} className="contact-location">{loc}</span>
              ))}
            </div>
          </div>

          {/* Decorative element */}
          <div className={`contact-decoration ${inView ? 'visible' : ''}`}>
            <div className="deco-line deco-line-1" />
            <div className="deco-line deco-line-2" />
            <div className="deco-line deco-line-3" />
            <div className="deco-circle" />
          </div>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          {fields.map((field, i) => (
            <div
              key={field.name}
              className={`form-group reveal ${inView ? 'visible' : ''}`}
              style={{ transitionDelay: `${0.3 + i * 0.1}s` }}
            >
              <input
                type={field.type}
                id={field.name}
                className={`form-input ${focused[field.name] ? 'focused' : ''}`}
                onFocus={() => handleFocus(field.name)}
                onBlur={(e) => handleBlur(field.name, e.target.value)}
                required
              />
              <label htmlFor={field.name} className="form-label">
                {t(`contact.form.${field.name}`)}
              </label>
              <div className="form-line" />
            </div>
          ))}

          <div className={`form-group reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.6s' }}>
            <textarea
              id="message"
              className={`form-input form-textarea ${focused.message ? 'focused' : ''}`}
              rows="4"
              onFocus={() => handleFocus('message')}
              onBlur={(e) => handleBlur('message', e.target.value)}
              required
            />
            <label htmlFor="message" className="form-label">
              {t('contact.form.message')}
            </label>
            <div className="form-line" />
          </div>

          <div className={`reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.7s' }}>
            <MagneticButton className="filled" type="submit">
              {t('contact.form.send')}
            </MagneticButton>
          </div>
        </form>
      </div>
    </section>
  );
}
