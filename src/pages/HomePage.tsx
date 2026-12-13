import { ProjectArt } from '../components/ProjectArt.tsx';
import { directionDetails, profile, resumes, resumeTitles, skills } from '../data/profile.ts';
import { featuredProjects, projects } from '../data/projects.ts';
import { catalogPath, projectPath } from '../data/routing.ts';
import type { Direction } from '../types/portfolio.ts';
import '../styles/home.css';

const directionKeys = Object.keys(directionDetails) as Direction[];

export function HomePage() {
  return (
    <>
      <section className="frame home-hero" aria-labelledby="home-title">
        <p className="home-eyebrow">Портфолио · Junior</p>
        <h1 id="home-title">
          {profile.name}
          <span aria-hidden="true">.</span>
        </h1>
        <div className="hero-body">
          <div>
            <p className="hero-subtitle">Автоматизация. Тестирование. Разработка.</p>
            <div className="hero-actions">
              <a className="home-button primary-button" href="#projects">
                Смотреть проекты <span aria-hidden="true">↓</span>
              </a>
              <a className="home-button" href="#resumes">
                Резюме
              </a>
            </div>
          </div>
          <div className="hero-aside">
            <p className="hero-description">
              Проектирую сервисы на Python, подключаю языковые модели и проверяю, как приложения
              работают в реальных сценариях.
            </p>
            <ul className="inline-list">
              {profile.contacts
                .filter(({ label }) => label !== 'Email')
                .map(({ href, label }) => (
                  <li key={href}>
                    <a className="arrow-link" href={href}>
                      {label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="frame tracks" aria-labelledby="directions-title">
        <h2 className="visually-hidden" id="directions-title">
          Профессиональные направления
        </h2>
        <div className="direction-grid">
          {directionKeys.map((direction) => {
            const { title, topics } = directionDetails[direction];
            return (
              <a
                key={direction}
                className="direction-card"
                href={`${catalogPath}?direction=${direction}`}
              >
                <svg
                  className="track-icon"
                  viewBox="0 0 32 32"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d={
                      {
                        'ai-automation':
                          'M5 8h12q7 0 7 6v3M27 24H15q-7 0-7-6v-3M20 14l4 4 4-4M4 18l4-4 4 4',
                        qa: 'M16 3 27 7v9q0 8-11 13Q5 24 5 16V7ZM11 15l4 4 7-8',
                        'python-backend': 'M10 9l-7 7 7 7M22 9l7 7-7 7M19 4l-6 24',
                      }[direction]
                    }
                  />
                </svg>
                <div className="direction-title">
                  <h3>{title}</h3>
                  <span aria-hidden="true">↗</span>
                </div>
                <ul>
                  {topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </a>
            );
          })}
        </div>
      </section>

      <section className="home-projects" id="projects" aria-labelledby="projects-title">
        <div className="frame home-section">
          <div className="home-section-heading">
            <h2 id="projects-title">Избранные проекты</h2>
            <a className="arrow-link" href={catalogPath}>
              Все проекты <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="feature-grid">
            {featuredProjects.map((featured) => {
              const project = projects.find(({ slug }) => slug === featured.slug);
              if (!project) return null;
              const { title, summary, stack, slug } = project;
              const { metrics, variant } = featured;
              return (
                <article key={slug} className={`feature-card feature-${variant} ${slug}`}>
                  <div className="feature-copy">
                    {variant === 'flagship' && <p className="home-eyebrow">Флагманский проект</p>}
                    <h3>{title}</h3>
                    <p className="feature-description">{summary}</p>
                    {metrics && (
                      <dl className="feature-metrics">
                        {metrics.map(({ value, label }) => (
                          <div key={label}>
                            <dt>{label}</dt>
                            <dd>
                              {value}
                              {/^[\d\s]+$/.test(value) && (
                                <span aria-hidden="true" data-count={value.replace(/\s/g, '')} />
                              )}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <SkillTags items={stack.slice(0, 5)} />
                    <a className="feature-link arrow-link" href={projectPath(slug)}>
                      Подробнее о проекте <span className="visually-hidden">{title}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  <ProjectArt project={project} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="frame home-section about-section" id="about" tabIndex={-1}>
        <h2>Обо мне</h2>
        <div className="about-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="frame home-section skills-section" aria-labelledby="skills-title">
        <h2 id="skills-title">Навыки</h2>
        <div className="direction-grid">
          {directionKeys.map((direction) => (
            <article key={direction} className="skill-card">
              <h3>{directionDetails[direction].title}</h3>
              <dl className="skill-groups">
                <dt>Фундаментальные знания</dt>
                <dd>
                  <SkillTags items={skills[direction].foundations} />
                </dd>
                <dt>Проектный опыт</dt>
                <dd>
                  <SkillTags items={skills[direction].applied} />
                </dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="frame home-section" aria-labelledby="education-title">
        <h2 id="education-title">Образование и сертификаты</h2>
        <div className="education-grid">
          <article className="education-card">
            <h3>{profile.education.institution}</h3>
            <p>{profile.education.course}</p>
            <p>Ожидаемый выпуск — {profile.education.expectedGraduation} год</p>
          </article>
          <article className="education-card">
            <p className="home-eyebrow">{profile.certificate.provider}</p>
            <h3>{profile.certificate.label}</h3>
            <p>{profile.certificate.result}</p>
            <a className="arrow-link" href={profile.certificate.href}>
              Проверить сертификат <span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <section className="frame home-section resume-section" id="resumes" tabIndex={-1}>
        <h2>Резюме</h2>
        <div className="direction-grid">
          {resumes.map(({ direction, filename }) => {
            const title = resumeTitles[direction];
            const url = `/resumes/${filename}`;
            return (
              <article key={direction} className="resume-card">
                <h3>{title}</h3>
                {AVAILABLE_RESUMES.includes(filename) ? (
                  <div className="resume-actions">
                    <a className="arrow-link" href={url}>
                      Открыть PDF <span className="visually-hidden">{title}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <a className="arrow-link" href={url} download>
                      Скачать <span className="visually-hidden">{title}</span>
                      <span aria-hidden="true">↓</span>
                    </a>
                  </div>
                ) : (
                  <p className="secondary">PDF пока недоступен</p>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

function SkillTags({ items }: { items: readonly string[] }) {
  return (
    <ul className="skill-tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
