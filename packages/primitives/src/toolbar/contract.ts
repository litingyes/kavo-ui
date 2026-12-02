import { someTrue } from '@kavo-ui/core';

export type ToolbarOrientation = 'horizontal' | 'vertical';

export interface ToolbarState {
  orientation?: ToolbarOrientation;
  disabled?: boolean;
}

export interface ToolbarRootPartProps {
  role: 'toolbar';
  'aria-orientation'?: 'vertical';
  'data-kavo-toolbar': '';
  'data-orientation': ToolbarOrientation;
  'data-disabled'?: '';
}

export function getToolbarRootProps(state: ToolbarState = {}): ToolbarRootPartProps {
  const orientation = state.orientation ?? 'horizontal';
  return {
    role: 'toolbar',
    'aria-orientation': orientation === 'vertical' ? 'vertical' : undefined,
    'data-kavo-toolbar': '',
    'data-orientation': orientation,
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface ToolbarItemOptions {
  value: string;
  pressed?: boolean;
  disabled?: boolean;
  active?: boolean;
}

export interface ToolbarButtonPartProps {
  type: 'button';
  disabled: boolean;
  tabIndex: number;
  'aria-pressed'?: 'true' | 'false';
  'data-kavo-toolbar-item': '';
  'data-value': string;
  'data-state'?: 'on' | 'off';
  'data-disabled'?: '';
}

export function getToolbarButtonProps(
  state: ToolbarState,
  options: ToolbarItemOptions,
): ToolbarButtonPartProps {
  const disabled = someTrue(state.disabled, options.disabled);
  return {
    type: 'button',
    disabled,
    tabIndex: disabled ? -1 : options.active ? 0 : -1,
    'aria-pressed': options.pressed === undefined ? undefined : options.pressed ? 'true' : 'false',
    'data-kavo-toolbar-item': '',
    'data-value': options.value,
    'data-state': options.pressed === undefined ? undefined : options.pressed ? 'on' : 'off',
    'data-disabled': disabled ? '' : undefined,
  };
}

export interface ToolbarLinkPartProps {
  'aria-disabled'?: 'true';
  tabIndex: number;
  'data-kavo-toolbar-item': '';
  'data-value': string;
  'data-disabled'?: '';
}

export function getToolbarLinkProps(
  state: ToolbarState,
  options: ToolbarItemOptions,
): ToolbarLinkPartProps {
  const disabled = someTrue(state.disabled, options.disabled);
  return {
    'aria-disabled': disabled ? 'true' : undefined,
    tabIndex: disabled ? -1 : options.active ? 0 : -1,
    'data-kavo-toolbar-item': '',
    'data-value': options.value,
    'data-disabled': disabled ? '' : undefined,
  };
}

export interface ToolbarGroupPartProps {
  role: 'group';
  'data-kavo-toolbar-group': '';
  'data-orientation': ToolbarOrientation;
}

export function getToolbarGroupProps(state: ToolbarState = {}): ToolbarGroupPartProps {
  return {
    role: 'group',
    'data-kavo-toolbar-group': '',
    'data-orientation': state.orientation ?? 'horizontal',
  };
}

export interface ToolbarInputPartProps {
  'data-kavo-toolbar-input': '';
  'data-disabled'?: '';
}

export function getToolbarInputProps(state: ToolbarState = {}): ToolbarInputPartProps {
  return {
    'data-kavo-toolbar-input': '',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface ToolbarSeparatorPartProps {
  role: 'separator';
  'aria-orientation': 'vertical' | 'horizontal';
  'data-kavo-toolbar-separator': '';
}

export function getToolbarSeparatorProps(state: ToolbarState = {}): ToolbarSeparatorPartProps {
  const orientation = state.orientation ?? 'horizontal';
  return {
    role: 'separator',
    'aria-orientation': orientation === 'horizontal' ? 'vertical' : 'horizontal',
    'data-kavo-toolbar-separator': '',
  };
}

/** Inputs keep their own arrow-key editing; the toolbar must not move focus. */
export function isToolbarInputNavigationKey(key: string): boolean {
  return (
    key.startsWith('Arrow') ||
    key === 'Home' ||
    key === 'End' ||
    key === 'PageUp' ||
    key === 'PageDown'
  );
}
