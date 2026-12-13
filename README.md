# Antonov Portfolio

[Сайт портфолио](https://ssavantonoff.github.io/) · [Проекты](https://ssavantonoff.github.io/projects/)

Персональное портфолио Савелия Антонова. Каталог проектов охватывает AI Automation & Integration, QA Engineering и Python Backend Development. Главная страница объединяет избранные проекты, навыки, образование и три варианта резюме.

## Стек и команды

React, TypeScript в строгом режиме, Vite, CSS, ESLint, Prettier, встроенный тестовый раннер Node.js. Для разработки используйте Node.js 24 LTS (см. `.nvmrc`). Точные версии зависимостей указываются в `package.json` и `package-lock.json`.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm run preview
```

Vite напечатает локальный адрес в терминале. Проверьте прямые ссылки `/projects/intake-ai/` и `/projects/?direction=qa`. Каталог, остальные проекты и страница 404 создаются в `dist/` вместе с главной. `npm run format` применяет Prettier.

## Контент

Карточки находятся в `src/data/projects.ts`, навыки, резюме и контакты — в `src/data/profile.ts`. В галереях 11 снимков Intake AI и Code Empire, девять снимков FSP Platform и восемь слайдов Finny. Исходники из `materials/` исключены из Git. В `public/projects/<slug>/` добавляйте только проверенные публичные копии без личных данных. PDF лежат в `public/resumes/`. Сборка создаёт отдельные заголовки и метаданные Open Graph. При смене домена обновите `origin` в `scripts/static-pages.mjs`.

- [Архитектура](docs/architecture.md)
- [Проекты и материалы](docs/project-inventory.md)
- [Дорожная карта](docs/roadmap.md)

## Размещение

Проверки запускаются при push и pull request. Для публикации выберите GitHub Actions в Settings → Pages, затем запустите [Build and publish to GitHub Pages](https://github.com/ssavantonoff/ssavantonoff.github.io/actions/workflows/pages.yml) из ветки `main`. Публикуется только каталог `dist/`.
