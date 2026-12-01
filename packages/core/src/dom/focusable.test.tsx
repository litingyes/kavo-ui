import { describe, expect, it } from 'vitest';
import { getFirstFocusable, getFocusableElements } from './focusable';

function createContainer(html: string): HTMLElement {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);
  return container;
}

describe('getFocusableElements', () => {
  it('returns focusable descendants in DOM order', () => {
    const container = createContainer(`
      <button id="first">First</button>
      <button id="disabled" disabled>Disabled</button>
      <input id="hidden" type="hidden" />
      <a id="link" href="/docs">Docs</a>
      <span id="negative" tabindex="-1">Negative</span>
      <div inert><button id="inert-child">Inert</button></div>
    `);

    const ids = getFocusableElements(container).map((element) => element.id);
    expect(ids).toEqual(['first', 'link']);
    expect(getFirstFocusable(container)?.id).toBe('first');
  });

  it('filters hidden elements', () => {
    const container = createContainer(`
      <button id="visible">Visible</button>
      <button id="hidden" hidden>Hidden</button>
      <button id="aria-hidden" aria-hidden="true">Aria hidden</button>
    `);

    expect(getFocusableElements(container).map((element) => element.id)).toEqual(['visible']);
  });

  it('returns an empty array when nothing is focusable', () => {
    const container = createContainer('<span>Nothing</span>');
    expect(getFocusableElements(container)).toEqual([]);
    expect(getFirstFocusable(container)).toBeNull();
  });
});
