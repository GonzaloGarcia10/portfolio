import { useLanguage } from '../context/LanguageContext';

const projects = [
  {
    title: 'Takeitrip',
    github: 'https://github.com/GonzaloGarcia10/Takeitrip',
    typeKey: 'projects.takeitrip.type',
    year: '2025',
    descKey: 'projects.takeitrip.desc',
    features: ['projects.takeitrip.feature1', 'projects.takeitrip.feature2', 'projects.takeitrip.feature3'],
    techs: ['Next.js', 'TypeScript', 'API Chat', 'Civitatis'],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    )
  },
  {
    title: 'Poketrip',
    github: 'https://github.com/GonzaloGarcia10/Poketrip',
    typeKey: 'projects.poketrip.type',
    year: '2024',
    descKey: 'projects.poketrip.desc',
    features: ['projects.poketrip.feature1', 'projects.poketrip.feature2', 'projects.poketrip.feature3'],
    techs: ['Django', 'PostgreSQL', 'OpenAI', 'Docker'],
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    )
  }
];

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">{t('projects.tag')}</span>
          <h2 className="section-title">{t('projects.title')}</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-image">
                <div className="project-image-placeholder">
                  {project.icon}
                </div>
                <div className="project-overlay">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="project-content">
                <div className="project-meta">
                  <span className="project-type">{t(project.typeKey)}</span>
                  <span className="project-year">{project.year}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{t(project.descKey)}</p>
                <div className="project-features">
                  {project.features.map((f) => (
                    <span key={f}>{t(f)}</span>
                  ))}
                </div>
                <div className="project-tech-stack">
                  {project.techs.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
