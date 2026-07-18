import { useLanguage } from '../context/LanguageContext';

const frontendSkills = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind'];
const backendSkills = ['Python', 'Django', 'PostgreSQL', 'REST APIs', 'OpenAI API'];
const devopsSkills = ['Docker', 'Linux', 'Git/GitHub', 'Nginx', 'Apache', 'Ansible'];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('skills.tag')}</span>
          <h2 className="section-title">{t('skills.title')}</h2>
        </div>

        <div className="skills-showcase">
          <div className="skill-group">
            <div className="skill-group-header">
              <div className="skill-group-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6"/>
                  <polyline points="8 6 2 12 8 18"/>
                </svg>
              </div>
              <h3>{t('skills.frontend')}</h3>
            </div>
            <div className="skill-tags">
              {frontendSkills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="skill-group">
            <div className="skill-group-header">
              <div className="skill-group-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                  <line x1="6" y1="6" x2="6.01" y2="6"/>
                  <line x1="6" y1="18" x2="6.01" y2="18"/>
                </svg>
              </div>
              <h3>{t('skills.backend')}</h3>
            </div>
            <div className="skill-tags">
              {backendSkills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="skill-group">
            <div className="skill-group-header">
              <div className="skill-group-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <h3>{t('skills.devops')}</h3>
            </div>
            <div className="skill-tags">
              {devopsSkills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
