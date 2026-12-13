import { directions } from './profile.ts';
import { projects } from './projects.ts';
import type { Direction, Project } from '../types/portfolio.ts';

export const catalogPath = '/projects/';
export const projectPath = (slug: string) => `${catalogPath}${slug}/`;

type Route =
  | { page: 'home' | 'not-found' }
  | { page: 'catalog'; direction: Direction | null }
  | { page: 'project'; project: Project };

export function resolveRoute({ pathname, search }: Pick<URL, 'pathname' | 'search'>): Route {
  const path = pathname.replace(/\/$/, '') || '/';
  if (path === '/') return { page: 'home' };
  if (path === '/projects') {
    const direction = new URLSearchParams(search).get('direction');
    return {
      page: 'catalog',
      direction:
        direction && Object.hasOwn(directions, direction) ? (direction as Direction) : null,
    };
  }
  const project = projects.find(({ slug }) => projectPath(slug) === `${path}/`);
  if (project) return { page: 'project', project };
  return { page: 'not-found' };
}

export function filterProjects(direction: Direction | null) {
  return direction
    ? projects.filter((project) => project.directions.includes(direction))
    : projects;
}
