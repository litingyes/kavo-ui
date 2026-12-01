import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPresence } from './presence';

function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      resolve();
    });
  });
}

beforeEach(() => {
  document.body.innerHTML = '';
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('createPresence', () => {
  it('completes on the next frame when there is no node', async () => {
    const onExitComplete = vi.fn<() => void>();
    createPresence(onExitComplete).watch(null);

    await nextFrame();
    expect(onExitComplete).toHaveBeenCalledTimes(1);
  });

  it('completes on the next frame when there is no animation', async () => {
    const node = document.createElement('div');
    document.body.append(node);

    const onExitComplete = vi.fn<() => void>();
    createPresence(onExitComplete).watch(node);

    await nextFrame();
    expect(onExitComplete).toHaveBeenCalledTimes(1);
  });

  it('waits for animationend when an animation duration is present', () => {
    const node = document.createElement('div');
    node.style.animationDuration = '200ms';
    document.body.append(node);

    const onExitComplete = vi.fn<() => void>();
    createPresence(onExitComplete).watch(node);
    expect(onExitComplete).not.toHaveBeenCalled();

    node.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(onExitComplete).toHaveBeenCalledTimes(1);
  });

  it('ignores animationend from child elements', () => {
    const node = document.createElement('div');
    node.style.animationDuration = '200ms';
    const child = document.createElement('span');
    node.append(child);
    document.body.append(node);

    const onExitComplete = vi.fn<() => void>();
    createPresence(onExitComplete).watch(node);

    child.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(onExitComplete).not.toHaveBeenCalled();

    node.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(onExitComplete).toHaveBeenCalledTimes(1);
  });

  it('stops listening after cleanup', () => {
    const node = document.createElement('div');
    node.style.animationDuration = '200ms';
    document.body.append(node);

    const onExitComplete = vi.fn<() => void>();
    const cleanup = createPresence(onExitComplete).watch(node);
    cleanup();

    node.dispatchEvent(new Event('animationend', { bubbles: true }));
    expect(onExitComplete).not.toHaveBeenCalled();
  });
});
