import { beforeEach, describe, expect, it } from 'vitest';
import { createFocusScope } from './focus-scope';

function press(target: HTMLElement, key: string, shiftKey = false): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
}

function createScope(): {
  scope: HTMLDivElement;
  first: HTMLButtonElement;
  last: HTMLButtonElement;
} {
  document.body.innerHTML = '';

  const scope = document.createElement('div');
  const first = document.createElement('button');
  first.type = 'button';
  first.textContent = 'First';
  const last = document.createElement('button');
  last.type = 'button';
  last.textContent = 'Last';
  scope.append(first, last);
  document.body.append(scope);

  return { scope, first, last };
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('createFocusScope', () => {
  it('focuses the first focusable element when activated', () => {
    const { scope, first } = createScope();
    const controller = createFocusScope({ getContainer: () => scope });

    controller.activate();
    expect(document.activeElement).toBe(first);
  });

  it('uses the requested initial focus', () => {
    const { scope, last } = createScope();
    const controller = createFocusScope({ getContainer: () => scope });

    controller.activate({ initialFocus: last });
    expect(document.activeElement).toBe(last);
  });

  it('wraps Tab and Shift+Tab', () => {
    const { scope, first, last } = createScope();
    const controller = createFocusScope({ getContainer: () => scope });
    controller.activate();

    last.focus();
    const forward = press(scope, 'Tab');
    expect(document.activeElement).toBe(first);
    expect(forward.defaultPrevented).toBe(true);

    first.focus();
    const backward = press(scope, 'Tab', true);
    expect(document.activeElement).toBe(last);
    expect(backward.defaultPrevented).toBe(true);
  });

  it('focuses the container when it has no focusable children', () => {
    document.body.innerHTML = '';
    const scope = document.createElement('div');
    scope.append(document.createTextNode('Nothing focusable'));
    document.body.append(scope);

    const controller = createFocusScope({ getContainer: () => scope });
    controller.activate();

    expect(document.activeElement).toBe(scope);
    expect(scope.getAttribute('tabindex')).toBe('-1');
  });

  it('restores focus on deactivate', async () => {
    const { scope } = createScope();
    const trigger = document.createElement('button');
    document.body.append(trigger);
    trigger.focus();

    const controller = createFocusScope({ getContainer: () => scope });
    controller.activate();
    controller.deactivate();

    await Promise.resolve();
    expect(document.activeElement).toBe(trigger);
  });

  it('does not restore focus when restoreFocus is false', async () => {
    const { scope } = createScope();
    const trigger = document.createElement('button');
    document.body.append(trigger);
    trigger.focus();

    const controller = createFocusScope({ getContainer: () => scope });
    controller.activate();
    controller.deactivate(false);

    await Promise.resolve();
    expect(document.activeElement).not.toBe(trigger);
  });

  it('suspends the trap without restoring focus', () => {
    const { scope, last } = createScope();
    const controller = createFocusScope({ getContainer: () => scope });
    const suspend = controller.activate();

    suspend();
    last.focus();

    const event = press(scope, 'Tab');
    expect(document.activeElement).toBe(last);
    expect(event.defaultPrevented).toBe(false);
  });
});
