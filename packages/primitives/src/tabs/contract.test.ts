import type { KeyboardLike, RovingFocusController } from '@kavo-ui/core';
import { describe, expect, it, vi } from 'vitest';
import {
  getTabsContentProps,
  getTabsIds,
  getTabsListKeyDownHandler,
  getTabsListProps,
  getTabsIndicatorProps,
  getTabsRootProps,
  getTabsTriggerHandlers,
  getTabsTriggerProps,
  type TabsState,
} from './contract';

const base: TabsState = {
  value: 'overview',
  baseId: 'tabs',
  orientation: 'horizontal',
  dir: 'ltr',
};

function keydown(key: string, target?: HTMLElement): KeyboardLike {
  return {
    key,
    shiftKey: false,
    target: target ?? null,
    defaultPrevented: false,
    preventDefault() {
      this.defaultPrevented = true;
    },
  };
}

function pointer(): { target: null; defaultPrevented: boolean; preventDefault: () => void } {
  return { target: null, defaultPrevented: false, preventDefault: () => {} };
}

function roving(): RovingFocusController & { calls: KeyboardLike[] } {
  const calls: KeyboardLike[] = [];
  return {
    calls,
    handleKeyDown(event) {
      calls.push(event);
    },
    focusItem() {
      // Intentionally does nothing; this test only asserts key handling.
    },
  };
}

describe('tabs contract', () => {
  it('tabs.roles: exposes the APG roles and wires triggers to panels', () => {
    const ids = getTabsIds('tabs');
    const trigger = getTabsTriggerProps(base, 'overview');
    const content = getTabsContentProps(base, 'overview');

    expect(getTabsListProps(base).role).toBe('tablist');
    expect(trigger.role).toBe('tab');
    expect(content.role).toBe('tabpanel');
    expect(trigger['aria-controls']).toBe(content.id);
    expect(content['aria-labelledby']).toBe(trigger.id);
    expect(trigger.id).toBe(ids.getTriggerId('overview'));
    expect(content.id).toBe(ids.getContentId('overview'));
  });

  it('tabs.selection: selected tabs are exposed and are the only tab stop', () => {
    const selected = getTabsTriggerProps(base, 'overview');
    const other = getTabsTriggerProps(base, 'settings');

    expect(selected['aria-selected']).toBe('true');
    expect(selected.tabIndex).toBe(0);
    expect(selected['data-state']).toBe('active');

    expect(other['aria-selected']).toBe('false');
    expect(other.tabIndex).toBe(-1);
    expect(other['data-state']).toBe('inactive');

    expect(getTabsContentProps(base, 'overview').hidden).toBe(false);
    expect(getTabsContentProps(base, 'settings').hidden).toBe(true);
    expect(getTabsContentProps(base, 'settings')['data-state']).toBe('inactive');
  });

  it('tabs.orientation: exposes orientation on the root and list', () => {
    const vertical: TabsState = { ...base, orientation: 'vertical' };

    expect(getTabsRootProps(vertical)['data-orientation']).toBe('vertical');
    expect(getTabsListProps(vertical)['aria-orientation']).toBe('vertical');
    expect(getTabsTriggerProps(vertical, 'overview')['data-orientation']).toBe('vertical');
  });

  it('tabs.rtl: exposes dir on the root for arrow-key direction', () => {
    const rtl: TabsState = { ...base, dir: 'rtl' };

    expect(getTabsRootProps(rtl).dir).toBe('rtl');
    expect(getTabsRootProps(rtl)['data-dir']).toBe('rtl');
  });

  it('tabs.disabled-skip: disabled tabs carry native disabled and a data attribute', () => {
    const disabled = getTabsTriggerProps(base, 'settings', { disabled: true });

    expect(disabled.disabled).toBe(true);
    expect(disabled['data-disabled']).toBe('');
    expect(getTabsTriggerProps(base, 'overview')['data-disabled']).toBeUndefined();
  });

  it('tabs.manual-activation: Enter and Space commit the focused tab in manual mode', () => {
    const setValue = vi.fn<(value: string) => void>();
    const tab = document.createElement('button');
    tab.setAttribute('role', 'tab');
    tab.dataset.value = 'settings';

    const handleKeyDown = getTabsListKeyDownHandler({
      activationMode: 'manual',
      setValue,
      roving: roving(),
      getContainer: () => null,
    });

    const enter = keydown('Enter', tab);
    handleKeyDown(enter);
    expect(setValue).toHaveBeenCalledWith('settings');
    expect(enter.defaultPrevented).toBe(true);

    handleKeyDown(keydown(' ', tab));
    expect(setValue).toHaveBeenCalledTimes(2);
  });

  it('tabs.manual-activation: arrow keys still move focus in manual mode', () => {
    const setValue = vi.fn<(value: string) => void>();
    const controller = roving();
    const handleKeyDown = getTabsListKeyDownHandler({
      activationMode: 'manual',
      setValue,
      roving: controller,
      getContainer: () => null,
    });

    const event = keydown('ArrowRight');
    handleKeyDown(event);

    expect(setValue).not.toHaveBeenCalled();
    expect(controller.calls).toStrictEqual([event]);
  });

  it('tabs.selection: clicking selects and focusing only selects in automatic mode', () => {
    const setValue = vi.fn<(value: string) => void>();

    const automatic = getTabsTriggerHandlers({
      value: 'settings',
      disabled: false,
      selected: false,
      activationMode: 'automatic',
      setValue,
    });
    automatic.onClick(pointer());
    automatic.onFocus(pointer());
    expect(setValue).toHaveBeenCalledTimes(2);

    setValue.mockClear();
    const manual = getTabsTriggerHandlers({
      value: 'settings',
      disabled: false,
      selected: false,
      activationMode: 'manual',
      setValue,
    });
    manual.onFocus(pointer());
    expect(setValue).not.toHaveBeenCalled();
  });

  it('tabs.disabled-skip: disabled tabs never change the value', () => {
    const setValue = vi.fn<(value: string) => void>();
    const handlers = getTabsTriggerHandlers({
      value: 'settings',
      disabled: true,
      selected: false,
      activationMode: 'automatic',
      setValue,
    });

    handlers.onClick(pointer());
    handlers.onFocus(pointer());
    expect(setValue).not.toHaveBeenCalled();
  });

  it('tabs.indicator: is decorative and tracks orientation', () => {
    expect(
      getTabsIndicatorProps({ value: 'one', baseId: 't', orientation: 'horizontal', dir: 'ltr' }),
    ).toStrictEqual({
      'aria-hidden': true,
      'data-kavo-tabs-indicator': '',
      'data-orientation': 'horizontal',
      'data-state': 'active',
    });
  });
});
