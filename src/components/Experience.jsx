import { useLanguage } from '../context/LanguageContext';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('experience.tag')}</span>
          <h2 className="section-title">{t('experience.title')}</h2>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <div className="timeline-info">
                  <h3 className="timeline-role">{t('experience.valendra.role')}</h3>
                  <p className="timeline-company">Valendra Tech SL</p>
                </div>
                <span className="timeline-date">{t('experience.valendra.date')}</span>
              </div>
              <p className="timeline-description">{t('experience.valendra.desc')}</p>
              <div className="timeline-techs">
                <span>TypeScript</span>
                <span>Next.js</span>
                <span>Git</span>
                <span>APIs</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <div className="timeline-info">
                  <h3 className="timeline-role">{t('experience.brutal.role')}</h3>
                  <p className="timeline-company">Brutal System</p>
                </div>
                <span className="timeline-date">{t('experience.brutal.date')}</span>
              </div>
              <p className="timeline-description">{t('experience.brutal.desc')}</p>
              <div className="timeline-techs">
                <span>Linux</span>
                <span>Docker</span>
                <span>Ansible</span>
                <span>Nginx</span>
              </div>
            </div>
          </div>
        </div>

        <div className="education-section">
          <h3 className="education-title">{t('education.title')}</h3>
          <div className="education-timeline">
            <div className="education-item">
              <div className="education-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="education-details">
                <span className="education-period">2024 — 2026</span>
                <h4>{t('education.daw')}</h4>
                <p className="education-center">{t('education.daw.center')}</p>
              </div>
            </div>
            <div className="education-item">
              <div className="education-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <div className="education-details">
                <span className="education-period">2022 — 2024</span>
                <h4>{t('education.smdr')}</h4>
                <p className="education-center">{t('education.smdr.center')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
