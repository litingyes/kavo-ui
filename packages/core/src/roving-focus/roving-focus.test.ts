import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createRovingFocus } from './roving-focus';

interface Fixture {
  container: HTMLDivElement;
  buttons: HTMLButtonElement[];
}

function press(target: HTMLElement, key: string, shiftKey = false): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
}

function createFixture(): Fixture {
  document.body.innerHTML = '';

  const container = document.createElement('div');
  const labels = ['a', 'b', 'c'];
  const buttons = labels.map((value) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.kavoCollectionItem = '';
    button.dataset.value = value;
    button.textContent = value.toUpperCase();
    if (value === 'b') button.dataset.disabled = '';
    container.append(button);
    return button;
  });

  document.body.append(container);
  return { container, buttons };
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('createRovingFocus', () => {
  it('moves horizontally and skips disabled items', () => {
    const { container, buttons } = createFixture();
    const onMove = vi.fn<(value: string, element: HTMLElement) => void>();
    const roving = createRovingFocus({ onMove });

    buttons[0]?.focus();
    const event = press(buttons[0] as HTMLButtonElement, 'ArrowRight');

    roving.handleKeyDown(event, container);
    expect(document.activeElement).toBe(buttons[2]);
    expect(onMove).toHaveBeenCalledWith('c', buttons[2]);
  });

  it('wraps by default', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus();

    buttons[2]?.focus();
    roving.handleKeyDown(press(buttons[2] as HTMLButtonElement, 'ArrowRight'), container);
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('clamps when loop is false', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus({ loop: false });

    buttons[2]?.focus();
    roving.handleKeyDown(press(buttons[2] as HTMLButtonElement, 'ArrowRight'), container);
    expect(document.activeElement).toBe(buttons[2]);
  });

  it('supports Home and End', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus();

    buttons[0]?.focus();
    roving.handleKeyDown(press(buttons[0] as HTMLButtonElement, 'End'), container);
    expect(document.activeElement).toBe(buttons[2]);

    roving.handleKeyDown(press(buttons[2] as HTMLButtonElement, 'Home'), container);
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('supports vertical orientation', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus({ orientation: 'vertical' });

    buttons[0]?.focus();
    roving.handleKeyDown(press(buttons[0] as HTMLButtonElement, 'ArrowDown'), container);
    expect(document.activeElement).toBe(buttons[2]);

    roving.handleKeyDown(press(buttons[2] as HTMLButtonElement, 'ArrowUp'), container);
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('reverses horizontal arrows in RTL', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus({ dir: 'rtl' });

    buttons[0]?.focus();
    roving.handleKeyDown(press(buttons[0] as HTMLButtonElement, 'ArrowRight'), container);
    expect(document.activeElement).toBe(buttons[2]);

    roving.handleKeyDown(press(buttons[2] as HTMLButtonElement, 'ArrowLeft'), container);
    expect(document.activeElement).toBe(buttons[0]);
  });

  it('prevents the default action only for handled keys', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus();
    buttons[0]?.focus();

    const handled = press(buttons[0] as HTMLButtonElement, 'ArrowRight');
    roving.handleKeyDown(handled, container);
    expect(handled.defaultPrevented).toBe(true);

    const ignored = press(buttons[0] as HTMLButtonElement, 'Enter');
    roving.handleKeyDown(ignored, container);
    expect(ignored.defaultPrevented).toBe(false);
  });

  it('focuses an item by value', () => {
    const { container, buttons } = createFixture();
    const roving = createRovingFocus();

    roving.focusItem(container, 'c');
    expect(document.activeElement).toBe(buttons[2]);
  });
});
