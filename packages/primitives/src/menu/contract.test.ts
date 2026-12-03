import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getMenuCheckboxItemProps,
  getMenuIds,
  getMenuKeyDownHandler,
  getMenuRadioItemProps,
  getMenuSubmenuTriggerProps,
  getMenuTriggerProps,
} from './contract';

const ids = getMenuIds('m');

afterEach(() => {
  document.body.replaceChildren();
});

function createMenu(
  items: { label: string; disabled?: boolean; submenu?: boolean }[],
): HTMLElement[] {
  const popup = document.createElement('div');
  popup.setAttribute('role', 'menu');
  const elements = items.map((item) => {
    const element = document.createElement('div');
    element.setAttribute('role', 'menuitem');
    element.tabIndex = -1;
    if (item.disabled) element.setAttribute('aria-disabled', 'true');
    if (item.submenu) element.setAttribute('aria-haspopup', 'menu');
    element.textContent = item.label;
    popup.append(element);
    return element;
  });
  document.body.append(popup);
  return elements;
}

function press(
  handler: ReturnType<typeof getMenuKeyDownHandler>,
  key: string,
  target: HTMLElement,
): void {
  handler({ key, preventDefault: vi.fn<() => void>(), target });
}

describe('menu contract', () => {
  it('menu.trigger: exposes menu relationships', () => {
    const props = getMenuTriggerProps({ open: true }, ids);
    expect(props['aria-haspopup']).toBe('menu');
    expect(props['aria-expanded']).toBe('true');
    expect(props['aria-controls']).toBe(ids.popupId);
  });

  it('menu.checkbox-item: exposes checked state', () => {
    expect(getMenuCheckboxItemProps(true)['aria-checked']).toBe('true');
    expect(getMenuCheckboxItemProps(false)['data-state']).toBe('unchecked');
  });

  it('menu.radio-item: uses menuitemradio', () => {
    expect(getMenuRadioItemProps(true).role).toBe('menuitemradio');
    expect(getMenuRadioItemProps(true)['aria-checked']).toBe('true');
  });

  it('menu.submenu: exposes the nested menu relationship', () => {
    const submenuIds = getMenuIds('sub');
    const closed = getMenuSubmenuTriggerProps({ open: true }, submenuIds, false);
    expect(closed.role).toBe('menuitem');
    expect(closed['aria-haspopup']).toBe('menu');
    expect(closed['aria-expanded']).toBe('false');
    expect(closed['aria-controls']).toBeUndefined();
    expect(closed['data-state']).toBe('closed');

    const open = getMenuSubmenuTriggerProps({ open: true }, submenuIds, true);
    expect(open['aria-expanded']).toBe('true');
    expect(open['aria-controls']).toBe(submenuIds.popupId);
    expect(open['data-state']).toBe('open');

    const disabled = getMenuSubmenuTriggerProps({ open: true, disabled: true }, submenuIds, false);
    expect(disabled['aria-disabled']).toBe('true');
    expect(disabled['data-disabled']).toBe('');
  });

  it('menu.submenu-keyboard: ArrowRight opens and ArrowLeft closes a submenu', () => {
    const elements = createMenu([{ label: 'Rename' }, { label: 'Share', submenu: true }]);
    const onOpenSubmenu = vi.fn<(trigger: HTMLElement) => void>();
    const onCloseSubmenu = vi.fn<() => void>();
    const handler = getMenuKeyDownHandler({ onOpenSubmenu, onCloseSubmenu });
    const trigger = elements.at(1)!;
    const plainItem = elements.at(0)!;

    press(handler, 'ArrowRight', trigger);
    expect(onOpenSubmenu).toHaveBeenCalledWith(trigger);

    press(handler, 'ArrowRight', plainItem);
    expect(onOpenSubmenu).toHaveBeenCalledTimes(1);

    press(handler, 'ArrowLeft', trigger);
    expect(onCloseSubmenu).toHaveBeenCalledTimes(1);
  });

  it('menu.submenu-keyboard: disabled submenu triggers do not open', () => {
    const elements = createMenu([{ label: 'Share', submenu: true, disabled: true }]);
    const onOpenSubmenu = vi.fn<(trigger: HTMLElement) => void>();
    const handler = getMenuKeyDownHandler({ onOpenSubmenu });
    const trigger = elements.at(0)!;

    press(handler, 'ArrowRight', trigger);
    expect(onOpenSubmenu).not.toHaveBeenCalled();
  });

  it('menu.keyboard: arrows skip disabled items', () => {
    const elements = createMenu([
      { label: 'One' },
      { label: 'Two', disabled: true },
      { label: 'Three' },
    ]);
    const first = elements.at(0)!;
    const last = elements.at(2)!;
    first.focus();
    const handler = getMenuKeyDownHandler();

    press(handler, 'ArrowDown', first);
    expect(last).toHaveFocus();

    press(handler, 'ArrowUp', last);
    expect(first).toHaveFocus();

    press(handler, 'End', first);
    expect(last).toHaveFocus();
  });

  it('menu.keyboard: ignores items inside a nested inline menu', () => {
    const elements = createMenu([{ label: 'One' }, { label: 'Two' }]);
    const popup = elements.at(0)!.parentElement!;
    const second = elements.at(1)!;
    const nestedPopup = document.createElement('div');
    nestedPopup.setAttribute('role', 'menu');
    const nestedItem = document.createElement('div');
    nestedItem.setAttribute('role', 'menuitem');
    nestedItem.tabIndex = -1;
    nestedItem.textContent = 'Nested';
    nestedPopup.append(nestedItem);
    popup.append(nestedPopup);
    const first = elements.at(0)!;
    first.focus();
    const handler = getMenuKeyDownHandler();

    press(handler, 'ArrowDown', first);
    expect(second).toHaveFocus();
    expect(nestedItem).not.toHaveFocus();
  });
});
