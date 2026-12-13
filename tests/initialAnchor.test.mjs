import assert from 'node:assert/strict';
import test from 'node:test';
import { initialAnchor } from '../src/layouts/initialAnchor.ts';

test('обновление и переход по истории не повторяют старый якорь', () => {
  for (const type of ['reload', 'back_forward']) {
    assert.equal(initialAnchor('#contacts', type), null);
    assert.equal(initialAnchor('#about', type), null);
  }
});

test('прямая ссылка открывает указанный раздел, без якоря прокрутки нет', () => {
  assert.equal(initialAnchor('', 'navigate'), null);
  assert.equal(initialAnchor('#contacts', 'navigate'), 'contacts');
  assert.equal(initialAnchor('#about', 'navigate'), 'about');
});
