import { catalogPath } from '../data/routing.ts';

export function NotFoundPage() {
  return (
    <>
      <h1>Страница не найдена</h1>
      <a href={catalogPath}>К каталогу проектов</a>
    </>
  );
}
