import { describe, expect, it } from 'vitest';
import { getCollectionItems } from './collection';

function createContainer(html: string): HTMLElement {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);
  return container;
}

describe('getCollectionItems', () => {
  it('reads values and disabled state in DOM order', () => {
    const container = createContainer(`
      <button data-kavo-collection-item data-value="a">A</button>
      <button data-kavo-collection-item data-value="b" data-disabled>B</button>
      <button data-kavo-collection-item data-value="c" aria-disabled="true">C</button>
      <button data-kavo-collection-item>Missing value</button>
    `);

    const items = getCollectionItems(container);
    expect(items.map((item) => item.value)).toEqual(['a', 'b', 'c']);
    expect(items.map((item) => item.disabled)).toEqual([false, true, true]);
  });

  it('supports a custom selector', () => {
    const container = createContainer(`
      <button role="tab" data-value="one">One</button>
      <button role="tab" data-value="two">Two</button>
    `);

    const items = getCollectionItems(container, '[role="tab"]');
    expect(items.map((item) => item.value)).toEqual(['one', 'two']);
  });

  it('returns an empty array for a missing container', () => {
    expect(getCollectionItems(null)).toEqual([]);
  });
});
