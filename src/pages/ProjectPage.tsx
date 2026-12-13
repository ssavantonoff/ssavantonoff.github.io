import { MediaViewer } from '../components/MediaViewer.tsx';
import { ProjectArt } from '../components/ProjectArt.tsx';
import { projects } from '../data/projects.ts';
import { catalogPath, projectPath } from '../data/routing.ts';
import type { Project } from '../types/portfolio.ts';

export function ProjectPage({ project }: { project: Project }) {
  const {
    title,
    slug,
    status,
    summary,
    stack,
    features,
    architecture,
    contribution,
    testing,
    limitations,
    repository,
    release,
    screenshots,
    slides,
    sources,
  } = project;
  return (
    <article className={`case ${slug}`}>
      <a className="arrow-link" href={catalogPath}>
        ← Все проекты
      </a>
      <header className="case-head">
        <div>
          <p className="home-eyebrow">{status}</p>
          <h1>{title}</h1>
          <p className="lead">{summary}</p>
          <div className="hero-actions">
            <a className="home-button primary-button" href={repository.href}>
              Код на GitHub ↗
            </a>
            {release && (
              <a className="home-button" href={release.href}>
                {release.label} ↗
              </a>
            )}
            {(screenshots.length > 0 || slides.length > 0) && (
              <a className="arrow-link" href="#gallery">
                Галерея ↓
              </a>
            )}
          </div>
        </div>
        <ProjectArt project={project} eager />
      </header>
      <div className="case-pair">
        <section>
          <h2>Задача</h2>
          <p>{project.problem}</p>
        </section>
        <section>
          <h2>Решение</h2>
          <p>{project.solution}</p>
        </section>
      </div>
      <section className="case-row">
        <h2>Что умеет {title}</h2>
        <Points items={features} />
      </section>
      {(screenshots.length > 0 || slides.length > 0) && (
        <div id="gallery">
          {screenshots.length > 0 && (
            <MediaViewer heading="Галерея" images={screenshots} note={project.galleryNote} />
          )}
          {slides.length > 0 && <MediaViewer heading="Презентация" images={slides} presentation />}
        </div>
      )}
      <section className="system">
        <h2>Архитектура</h2>
        <ol className="flow">
          {project.flow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{architecture}</p>
        <ul className="skill-tags">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      {contribution && (
        <section className="case-row">
          <h2>Мой вклад</h2>
          <div>
            <p>{contribution.description}</p>
            {contribution.source && (
              <a className="arrow-link" href={contribution.source.href}>
                {contribution.source.label} ↗
              </a>
            )}
          </div>
        </section>
      )}
      <section className="case-row">
        <h2>Результаты и проверки</h2>
        <Points items={testing} />
      </section>
      <section className="case-row">
        <h2>Ограничения</h2>
        <Points items={limitations} />
      </section>
      <section className="case-row">
        <h2>Источники</h2>
        <div>
          {sources.map(({ href, label }) => (
            <div key={href}>
              <a className="arrow-link" href={href}>
                {label} ↗
              </a>
            </div>
          ))}
        </div>
      </section>
      <nav className="related" aria-label="Другие проекты">
        {projects
          .filter((p) => p.slug !== slug)
          .map((p) => (
            <a key={p.slug} href={projectPath(p.slug)}>
              {p.title} →
            </a>
          ))}
      </nav>
    </article>
  );
}
function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="points">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  );
}
