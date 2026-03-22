import { useLang } from '../../context/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="footer">
      <div className="footer-inner container">
        <div className="footer-brand">
          <span className="footer-logo">N<span className="footer-dot">.</span>H</span>
          <p className="footer-tagline">{t('footer.tagline')}</p>
        </div>

        <div className="footer-social">
          {['instagram', 'linkedin', 'behance', 'pinterest'].map(s => (
            <a key={s} href="#" className="social-link" data-cursor="pointer">
              {t(`footer.social.${s}`)}
            </a>
          ))}
        </div>

        <p className="footer-copyright">{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
