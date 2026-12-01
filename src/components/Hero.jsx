import { useLanguage } from '../context/LanguageContext';

const BASE_URL = import.meta.env.BASE_URL;

export default function Hero() {
  const { t } = useLanguage();

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-greeting">{t('hero.greeting')}</span>
              <span className="hero-name">Gonzalo García Vega</span>
            </h1>
            <p className="hero-role">{t('hero.role')}</p>
            <p className="hero-description">{t('hero.desc')}</p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary btn-lg" onClick={(e) => handleNavClick(e, '#projects')}>{t('hero.viewWork')}</a>
              <a href="#contact" className="btn btn-ghost btn-lg" onClick={(e) => handleNavClick(e, '#contact')}>{t('hero.contact')}</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-wrapper">
              <div className="photo-frame">
                <img src={`${BASE_URL}assets/img/foto.png`} alt="Gonzalo García Vega" className="profile-photo" onError={(e) => { e.target.style.display = 'none'; e.target.nextElementSibling.style.display = 'flex'; }} />
                <div className="photo-placeholder" style={{ display: 'none' }}>
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span>{t('hero.photoPlaceholder')}</span>
                </div>
              </div>
              <div className="photo-decoration"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span>{t('hero.scroll')}</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
