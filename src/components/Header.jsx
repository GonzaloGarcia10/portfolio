import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Header() {
  const { lang, changeLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e, href) => {
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <a href="#" className="logo-link">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#logo-gradient)"/>
                <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="#6366f1"/>
                    <stop offset="1" stopColor="#8b5cf6"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="logo-text">Gonzalo García</span>
          </a>

          <nav className={`nav ${menuOpen ? 'mobile-open' : ''}`}>
            <a href="#about" className="nav-link" onClick={(e) => handleNavClick(e, '#about')}>{t('nav.about')}</a>
            <a href="#skills" className="nav-link" onClick={(e) => handleNavClick(e, '#skills')}>{t('nav.skills')}</a>
            <a href="#projects" className="nav-link" onClick={(e) => handleNavClick(e, '#projects')}>{t('nav.projects')}</a>
            <a href="#experience" className="nav-link" onClick={(e) => handleNavClick(e, '#experience')}>{t('nav.experience')}</a>
            <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, '#contact')}>{t('nav.contact')}</a>
          </nav>

          <div className="header-actions">
            <div className="lang-toggle">
              <button className={`lang-btn ${lang === 'es' ? 'active' : ''}`} onClick={() => changeLanguage('es')}>ES</button>
              <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => changeLanguage('en')}>EN</button>
            </div>
            <a href="#contact" className="btn btn-primary" onClick={(e) => handleNavClick(e, '#contact')}>{t('nav.hire')}</a>
          </div>

          <button className={`mobile-menu-toggle ${menuOpen ? 'active' : ''}`} aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
