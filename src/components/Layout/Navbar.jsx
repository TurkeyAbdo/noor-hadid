import { useState, useEffect } from 'react';
import { useLang } from '../../context/LanguageContext';
import './Navbar.css';

export default function Navbar() {
  const { t, lang, setLang, isTransitioning } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = ['about', 'services', 'portfolio', 'testimonials', 'blog', 'contact'];

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled || menuOpen ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''} ${isTransitioning ? 'transitioning' : ''}`}>
      <div className="navbar-inner container">
        <button className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-n">N</span>
          <span className="logo-dot">.</span>
          <span className="logo-h">H</span>
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(item => (
            <button key={item} className="nav-link" onClick={() => scrollTo(item)}>
              {t(`nav.${item}`)}
            </button>
          ))}
        </div>

        <div className="navbar-actions">
          <button className="lang-toggle" onClick={setLang} data-cursor="pointer">
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
            <span className="lang-divider">|</span>
            <span className={lang === 'ar' ? 'active' : ''}>عربي</span>
          </button>

          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
