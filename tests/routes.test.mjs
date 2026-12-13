import assert from 'node:assert/strict';
import { URL } from 'node:url';
import test from 'node:test';
import { projects } from '../src/data/projects.ts';
import { filterProjects, projectPath, resolveRoute } from '../src/data/routing.ts';

const resolve = (path) => resolveRoute(new URL(path, 'https://example.test'));

test('главная и каталог доступны по своим адресам', () => {
  assert.deepEqual(resolve('/'), { page: 'home' });
  assert.deepEqual(resolve('/projects/'), { page: 'catalog', direction: null });
});

test('прямые ссылки на все проекты уникальны и разрешаются со слешем и без', () => {
  assert.equal(new Set(projects.map(({ slug }) => slug)).size, projects.length);
  for (const project of projects) {
    const path = projectPath(project.slug);
    assert.deepEqual(resolve(path), { page: 'project', project });
    assert.deepEqual(resolve(path.slice(0, -1)), { page: 'project', project });
  }
});

test('каталог фильтрует проекты и сохраняет направление в адресе', () => {
  const route = resolve('/projects/?direction=ai-automation');
  assert.deepEqual(route, { page: 'catalog', direction: 'ai-automation' });
  assert.deepEqual(
    filterProjects(route.direction).map(({ slug }) => slug),
    ['intake-ai'],
  );
  assert.equal(filterProjects('qa').length, 4);
  assert.equal(filterProjects('python-backend').length, 2);
});

test('неизвестный фильтр возвращает полный каталог, неизвестный путь даёт 404', () => {
  assert.deepEqual(resolve('/projects/?direction=toString'), { page: 'catalog', direction: null });
  assert.deepEqual(resolve('/projects/unknown/'), { page: 'not-found' });
  assert.deepEqual(resolve('/unknown/'), { page: 'not-found' });
});
