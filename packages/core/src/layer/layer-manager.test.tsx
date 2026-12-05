import { fireEvent } from '@testing-library/dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  registerLayer,
  isNodeInLayerAbove,
  type DismissReason,
  __getLayerCountForTests,
  __getModalCountForTests,
  __resetLayerStackForTests,
} from './layer-manager';
import { getPortalRoot, __resetPortalRootForTests } from './portal-root';
import { __resetScrollLockForTests } from './scroll-lock';

interface Setup {
  background: HTMLDivElement;
  node: HTMLDivElement;
  secondNode: HTMLDivElement;
  trigger: HTMLButtonElement;
}

function setup(): Setup {
  document.body.innerHTML = '';
  const portal = getPortalRoot();
  if (!portal) throw new Error('Portal root was not created.');

  const background = document.createElement('div');
  background.id = 'background';
  document.body.insertBefore(background, portal);

  const node = document.createElement('div');
  node.innerHTML = '<button type="button">Inside</button>';
  portal.append(node);

  const secondNode = document.createElement('div');
  secondNode.innerHTML = '<button type="button">Second</button>';
  portal.append(secondNode);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.textContent = 'Trigger';
  background.append(trigger);

  return { background, node, secondNode, trigger };
}

afterEach(() => {
  __resetLayerStackForTests();
  __resetScrollLockForTests();
  __resetPortalRootForTests();
  document.body.innerHTML = '';
});

describe('layer manager', () => {
  it('registers and unregisters layers', () => {
    const { node } = setup();
    const unregister = registerLayer({ nodeRef: { current: node } });
    expect(__getLayerCountForTests()).toBe(1);
    unregister();
    expect(__getLayerCountForTests()).toBe(0);
  });

  it('only dismisses the topmost layer on Escape', () => {
    const { node, secondNode } = setup();
    const first = vi.fn<(reason: DismissReason) => void>();
    const second = vi.fn<(reason: DismissReason) => void>();
    const unregisterFirst = registerLayer({
      nodeRef: { current: node },
      closeOnEscape: true,
      onDismiss: first,
    });
    const unregisterSecond = registerLayer({
      nodeRef: { current: secondNode },
      closeOnEscape: true,
      onDismiss: second,
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(second).toHaveBeenCalledWith('escape');
    expect(first).not.toHaveBeenCalled();

    unregisterSecond();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(first).toHaveBeenCalledWith('escape');

    unregisterFirst();
  });

  it('does not close lower layers when the top layer disables Escape', () => {
    const { node, secondNode } = setup();
    const first = vi.fn<(reason: DismissReason) => void>();
    const second = vi.fn<(reason: DismissReason) => void>();
    const unregisterFirst = registerLayer({
      nodeRef: { current: node },
      closeOnEscape: true,
      onDismiss: first,
    });
    const unregisterSecond = registerLayer({
      nodeRef: { current: secondNode },
      closeOnEscape: false,
      onDismiss: second,
    });

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();

    unregisterSecond();
    unregisterFirst();
  });

  it('dismisses on outside pointer down and ignores inside/trigger presses', () => {
    const { node, trigger } = setup();
    const onDismiss = vi.fn<(reason: DismissReason) => void>();
    const unregister = registerLayer({
      nodeRef: { current: node },
      triggerRef: { current: trigger },
      closeOnOutsidePress: true,
      onDismiss,
    });

    fireEvent.pointerDown(trigger);
    expect(onDismiss).not.toHaveBeenCalled();

    fireEvent.pointerDown(node);
    expect(onDismiss).not.toHaveBeenCalled();

    fireEvent.pointerDown(document.body);
    expect(onDismiss).toHaveBeenCalledWith('outside-press');

    unregister();
  });

  it('honors closeOnOutsidePress and onPointerDownOutside', () => {
    const { node } = setup();
    const disabled = vi.fn<(reason: DismissReason) => void>();
    const prevented = vi.fn<() => void>();
    const preventedDismiss = vi.fn<(reason: DismissReason) => void>();

    const unregisterDisabled = registerLayer({
      nodeRef: { current: node },
      closeOnOutsidePress: false,
      onDismiss: disabled,
    });
    fireEvent.pointerDown(document.body);
    expect(disabled).not.toHaveBeenCalled();
    unregisterDisabled();

    const unregisterPrevented = registerLayer({
      nodeRef: { current: node },
      closeOnOutsidePress: true,
      onPointerDownOutside: (event) => {
        prevented();
        event.preventDefault();
      },
      onDismiss: preventedDismiss,
    });
    fireEvent.pointerDown(document.body);
    expect(prevented).toHaveBeenCalled();
    expect(preventedDismiss).not.toHaveBeenCalled();
    unregisterPrevented();
  });

  it('applies inert and scroll lock for modal layers with reference counting', () => {
    const { background, node, secondNode } = setup();
    expect(__getModalCountForTests()).toBe(0);

    const unregisterFirst = registerLayer({
      nodeRef: { current: node },
      modal: true,
    });
    expect(__getModalCountForTests()).toBe(1);
    expect(background).toHaveAttribute('inert');
    expect(document.documentElement.style.overflow).toBe('hidden');

    const unregisterSecond = registerLayer({
      nodeRef: { current: secondNode },
      modal: true,
    });
    expect(__getModalCountForTests()).toBe(2);
    expect(background).toHaveAttribute('inert');

    unregisterSecond();
    expect(__getModalCountForTests()).toBe(1);
    expect(background).toHaveAttribute('inert');

    unregisterFirst();
    expect(__getModalCountForTests()).toBe(0);
    expect(background).not.toHaveAttribute('inert');
    expect(document.documentElement.style.overflow).toBe('');
  });

  it('does not remove an inert attribute it did not add', () => {
    const { background, node } = setup();
    background.setAttribute('inert', '');

    const unregister = registerLayer({ nodeRef: { current: node }, modal: true });
    unregister();

    expect(background).toHaveAttribute('inert');
  });

  it('isNodeInLayerAbove: only counts layers that do not own the container', () => {
    const { background, node } = setup();
    const container = document.createElement('div');
    background.append(container);
    const target = node.querySelector('button');
    expect(target).not.toBeNull();

    expect(isNodeInLayerAbove(target, container)).toBe(false);

    const unregisterPopup = registerLayer({ nodeRef: { current: node } });
    expect(isNodeInLayerAbove(target, container)).toBe(true);

    const unregisterOwner = registerLayer({ nodeRef: { current: background } });
    expect(isNodeInLayerAbove(target, container)).toBe(true);
    expect(isNodeInLayerAbove(container, container)).toBe(false);

    unregisterOwner();
    unregisterPopup();
    expect(isNodeInLayerAbove(target, container)).toBe(false);
  });
});
