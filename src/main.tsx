import './styles/tokens.css';
import './styles/global.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { resolveRoute } from './data/routing.ts';
import { SiteLayout } from './layouts/SiteLayout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { ProjectPage } from './pages/ProjectPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import './styles/cases.css';
import './styles/motion.css';

const route = resolveRoute(window.location);
const root = document.getElementById('root');

if (!root) throw new Error('Не найден контейнер приложения');

if (route.page === 'project') document.title = `${route.project.title} — Савелий Антонов`;
if (route.page === 'catalog') document.title = 'Проекты — Савелий Антонов';
if (route.page === 'not-found') document.title = 'Страница не найдена — Савелий Антонов';

createRoot(root).render(
  <StrictMode>
    <SiteLayout page={route.page}>
      {route.page === 'home' && <HomePage />}
      {route.page === 'catalog' && <ProjectsPage direction={route.direction} />}
      {route.page === 'project' && <ProjectPage project={route.project} />}
      {route.page === 'not-found' && <NotFoundPage />}
    </SiteLayout>
  </StrictMode>,
);
