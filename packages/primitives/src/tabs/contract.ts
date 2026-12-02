import { sanitizeIdPart, type KeyboardLike, type RovingFocusController } from '@kavo-ui/core';
import type { PointerLike } from '../types';

export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsActivationMode = 'automatic' | 'manual';
export type TabsDirection = 'ltr' | 'rtl';
export type TabsActivationDirection = 'forward' | 'backward' | 'none';

export interface TabsState {
  value: string;
  baseId: string;
  orientation: TabsOrientation;
  dir: TabsDirection;
  activationDirection?: TabsActivationDirection;
}

export interface TabsIds {
  getTriggerId: (value: string) => string;
  getContentId: (value: string) => string;
}

export function getTabsIds(baseId: string): TabsIds {
  return {
    getTriggerId: (value: string) => `${baseId}-trigger-${sanitizeIdPart(value)}`,
    getContentId: (value: string) => `${baseId}-content-${sanitizeIdPart(value)}`,
  };
}

export interface TabsRootPartProps {
  dir: TabsDirection;
  'data-kavo-tabs': '';
  'data-orientation': TabsOrientation;
  'data-dir': TabsDirection;
  'data-activation-direction': TabsActivationDirection;
}

export function getTabsRootProps(state: TabsState): TabsRootPartProps {
  return {
    dir: state.dir,
    'data-kavo-tabs': '',
    'data-orientation': state.orientation,
    'data-dir': state.dir,
    'data-activation-direction': state.activationDirection ?? 'none',
  };
}

export interface TabsListPartProps {
  role: 'tablist';
  'aria-orientation': TabsOrientation;
  'data-kavo-tabs-list': '';
  'data-orientation': TabsOrientation;
}

export function getTabsListProps(state: TabsState): TabsListPartProps {
  return {
    role: 'tablist',
    'aria-orientation': state.orientation,
    'data-kavo-tabs-list': '',
    'data-orientation': state.orientation,
  };
}

export interface TabsListHandlerOptions {
  activationMode: TabsActivationMode;
  setValue: (value: string) => void;
  roving: RovingFocusController;
  getContainer: () => HTMLElement | null;
}

/**
 * Manual activation needs Enter/Space to commit the focused tab; arrow keys
 * only move focus. Automatic activation commits on focus, which the roving
 * controller reports through `onMove`.
 */
export function getTabsListKeyDownHandler({
  activationMode,
  setValue,
  roving,
  getContainer,
}: TabsListHandlerOptions): (event: KeyboardLike) => void {
  return (event: KeyboardLike) => {
    if (
      activationMode === 'manual' &&
      (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar')
    ) {
      const target =
        event.target instanceof HTMLElement
          ? event.target.closest<HTMLElement>('[role="tab"]')
          : null;
      const nextValue = target?.dataset.value;
      if (nextValue && !target?.hasAttribute('disabled')) {
        event.preventDefault();
        setValue(nextValue);
        return;
      }
    }

    roving.handleKeyDown(event, getContainer());
  };
}

export interface TabsTriggerOptions {
  disabled?: boolean;
}

export interface TabsTriggerPartProps {
  type: 'button';
  role: 'tab';
  id: string;
  'aria-selected': 'true' | 'false';
  'aria-controls': string;
  tabIndex: number;
  disabled: boolean;
  'data-kavo-collection-item': '';
  'data-value': string;
  'data-state': 'active' | 'inactive';
  'data-disabled'?: '';
  'data-orientation': TabsOrientation;
}

export interface TabsTriggerHandlerOptions {
  value: string;
  disabled: boolean;
  selected: boolean;
  activationMode: TabsActivationMode;
  setValue: (value: string) => void;
}

export function getTabsTriggerHandlers({
  value,
  disabled,
  selected,
  activationMode,
  setValue,
}: TabsTriggerHandlerOptions): {
  onClick: (event: PointerLike) => void;
  onFocus: (event: PointerLike) => void;
} {
  return {
    onClick: () => {
      if (disabled) return;
      setValue(value);
    },
    onFocus: () => {
      if (disabled) return;
      if (activationMode === 'automatic' && !selected) setValue(value);
    },
  };
}

export function isTabsValueSelected(state: TabsState, value: string): boolean {
  return state.value === value;
}

export function getTabsTriggerProps(
  state: TabsState,
  value: string,
  options: TabsTriggerOptions = {},
): TabsTriggerPartProps {
  const disabled = options.disabled ?? false;
  const selected = isTabsValueSelected(state, value);
  const ids = getTabsIds(state.baseId);

  return {
    type: 'button',
    role: 'tab',
    id: ids.getTriggerId(value),
    'aria-selected': selected ? 'true' : 'false',
    'aria-controls': ids.getContentId(value),
    tabIndex: selected ? 0 : -1,
    disabled,
    'data-kavo-collection-item': '',
    'data-value': value,
    'data-state': selected ? 'active' : 'inactive',
    'data-disabled': disabled ? '' : undefined,
    'data-orientation': state.orientation,
  };
}

export interface TabsIndicatorPartProps {
  'aria-hidden': true;
  'data-kavo-tabs-indicator': '';
  'data-orientation': TabsOrientation;
  'data-state': 'active';
}

export function getTabsIndicatorProps(state: TabsState): TabsIndicatorPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-tabs-indicator': '',
    'data-orientation': state.orientation,
    'data-state': 'active',
  };
}

export interface TabsContentPartProps {
  role: 'tabpanel';
  id: string;
  'aria-labelledby': string;
  tabIndex: number;
  hidden: boolean;
  'data-kavo-tabs-content': '';
  'data-state': 'active' | 'inactive';
  'data-orientation': TabsOrientation;
}

export function getTabsContentProps(state: TabsState, value: string): TabsContentPartProps {
  const selected = isTabsValueSelected(state, value);
  const ids = getTabsIds(state.baseId);

  return {
    role: 'tabpanel',
    id: ids.getContentId(value),
    'aria-labelledby': ids.getTriggerId(value),
    tabIndex: 0,
    hidden: !selected,
    'data-kavo-tabs-content': '',
    'data-state': selected ? 'active' : 'inactive',
    'data-orientation': state.orientation,
  };
}
