import { ProjectList } from '../components/ProjectList.tsx';
import { directions } from '../data/profile.ts';
import { catalogPath, filterProjects } from '../data/routing.ts';
import type { Direction } from '../types/portfolio.ts';

export function ProjectsPage({ direction }: { direction: Direction | null }) {
  return (
    <div className="catalog">
      <h1>Проекты</h1>
      <nav aria-label="Фильтр по направлению">
        <a href={catalogPath} aria-current={direction === null ? 'true' : undefined}>
          Все
        </a>
        {Object.entries(directions).map(([key, label]) => (
          <a
            key={key}
            href={`${catalogPath}?direction=${key}`}
            aria-current={direction === key ? 'true' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <ProjectList projects={filterProjects(direction)} />
    </div>
  );
}
