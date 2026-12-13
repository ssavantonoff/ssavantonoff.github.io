import { featuredProjects } from '../data/projects.ts';
import type { Project } from '../types/portfolio.ts';

export function ProjectArt({ project, eager = false }: { project: Project; eager?: boolean }) {
  const { slug, screenshots } = project;
  const feature = featuredProjects.find((item) => item.slug === slug);
  const cover = feature?.cover ?? screenshots[0] ?? project.slides[0];
  if (cover)
    return (
      <figure className="feature-cover">
        <img {...cover} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </figure>
    );
  return null;
}
