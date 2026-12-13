import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { URL } from 'node:url';
import { projects } from '../src/data/projects.ts';
import { catalogPath, projectPath } from '../src/data/routing.ts';

const origin = 'https://ssavantonoff.github.io';
const dist = new URL('../dist/', import.meta.url);
const shell = await readFile(new URL('index.html', dist), 'utf8');

function escape(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function page(path, title, description) {
  const file = new URL(path === null ? '404.html' : path.slice(1) + 'index.html', dist);
  const properties = {
    'og:locale': 'ru_RU',
    'og:type': 'website',
    'og:title': title,
    'og:description': description,
    'og:image': origin + '/preview.png',
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:image:alt': 'Савелий Антонов — AI Automation, QA, Python Backend',
    'og:url': origin + path,
  };
  const tags =
    path === null
      ? '<meta name="robots" content="noindex">'
      : Object.entries(properties)
          .map(([name, value]) => `<meta property="${name}" content="${escape(value)}">`)
          .join('\n    ');
  const html = shell
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/,
      () => `<meta name="description" content="${escape(description)}">\n    ${tags}`,
    );
  await mkdir(new URL('.', file), { recursive: true });
  await writeFile(file, html);
}
await page(
  '/',
  'Савелий Антонов — портфолио',
  'Автоматизация с языковыми моделями, тестирование и Python-разработка. Четыре проекта Савелия Антонова, исходный код и резюме.',
);
await page(
  catalogPath,
  'Проекты — Савелий Антонов',
  'Intake AI, FSP Platform, Finny и Code Empire. Как устроены проекты, за что я отвечал и что показали проверки.',
);
for (const project of projects)
  await page(projectPath(project.slug), project.title + ' — Савелий Антонов', project.summary);
await page(
  null,
  'Страница не найдена — Савелий Антонов',
  'Перейдите на главную страницу или в каталог проектов Савелия Антонова.',
);
