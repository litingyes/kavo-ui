export interface CollapsibleState {
  open: boolean;
  disabled?: boolean;
}

export interface CollapsibleIds {
  triggerId: string;
  panelId: string;
}

export function getCollapsibleIds(baseId: string): CollapsibleIds {
  return {
    triggerId: `${baseId}-trigger`,
    panelId: `${baseId}-panel`,
  };
}

export interface CollapsibleRootPartProps {
  'data-kavo-collapsible': '';
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export function getCollapsibleRootProps(state: CollapsibleState): CollapsibleRootPartProps {
  return {
    'data-kavo-collapsible': '',
    'data-state': state.open ? 'open' : 'closed',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface CollapsibleTriggerPartProps {
  type: 'button';
  id: string;
  'aria-expanded': 'true' | 'false';
  'aria-controls': string;
  disabled: boolean;
  'data-kavo-collapsible-trigger': '';
  'data-state': 'open' | 'closed';
  'data-disabled'?: '';
}

export function getCollapsibleTriggerProps(
  state: CollapsibleState,
  ids: CollapsibleIds,
): CollapsibleTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': ids.panelId,
    disabled: state.disabled ?? false,
    'data-kavo-collapsible-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface CollapsiblePanelOptions {
  /** True once the closing animation has finished. */
  hidden?: boolean;
  hiddenUntilFound?: boolean;
}

export interface CollapsiblePanelPartProps {
  id: string;
  role: 'region';
  'aria-labelledby': string;
  'data-kavo-collapsible-panel': '';
  'data-state': 'open' | 'closed';
  hidden?: boolean | 'until-found';
}

export function getCollapsiblePanelProps(
  state: CollapsibleState,
  ids: CollapsibleIds,
  options: CollapsiblePanelOptions = {},
): CollapsiblePanelPartProps {
  const hidden = options.hidden ?? false;
  return {
    id: ids.panelId,
    role: 'region',
    'aria-labelledby': ids.triggerId,
    'data-kavo-collapsible-panel': '',
    'data-state': state.open ? 'open' : 'closed',
    hidden: hidden ? (options.hiddenUntilFound ? 'until-found' : true) : undefined,
  };
}
