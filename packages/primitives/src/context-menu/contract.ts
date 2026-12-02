export interface ContextMenuState {
  open: boolean;
}

export interface ContextMenuTriggerPartProps {
  type: 'button';
  tabIndex: number;
  'aria-haspopup': 'menu';
  'aria-expanded': 'true' | 'false';
  'aria-controls'?: string;
  'data-kavo-context-menu-trigger': '';
  'data-state': 'open' | 'closed';
}

export function getContextMenuTriggerProps(
  state: ContextMenuState,
  popupId: string,
): ContextMenuTriggerPartProps {
  return {
    type: 'button',
    tabIndex: 0,
    'aria-haspopup': 'menu',
    'aria-expanded': state.open ? 'true' : 'false',
    'aria-controls': state.open ? popupId : undefined,
    'data-kavo-context-menu-trigger': '',
    'data-state': state.open ? 'open' : 'closed',
  };
}

export interface ContextMenuPositionerPartProps {
  'data-kavo-context-menu-positioner': '';
  'data-positioned'?: '';
}

export function getContextMenuPositionerProps(positioned: boolean): ContextMenuPositionerPartProps {
  return {
    'data-kavo-context-menu-positioner': '',
    'data-positioned': positioned ? '' : undefined,
  };
}
