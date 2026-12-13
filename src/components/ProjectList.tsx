import { projectPath } from '../data/routing.ts';
import type { Project } from '../types/portfolio.ts';
import { ProjectArt } from './ProjectArt.tsx';
export function ProjectList({ projects }: { projects: readonly Project[] }) {
  if (!projects.length) return <p>В этом направлении пока нет проектов.</p>;
  return (
    <ul className="project-list">
      {projects.map((project) => (
        <li key={project.slug} className={`feature-card ${project.slug}`}>
          <ProjectArt project={project} />
          <div className="feature-copy">
            <p className="home-eyebrow">{project.status}</p>
            <h2>
              <a className="feature-link" href={projectPath(project.slug)}>
                {project.title} ↗
              </a>
            </h2>
            <p className="secondary">{project.summary}</p>
            <ul className="skill-tags">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
