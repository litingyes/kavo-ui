export interface NavigationMenuState {
  openValue: string | null;
}

export interface NavigationMenuIds {
  triggerId: string;
  contentId: string;
}

export function getNavigationMenuIds(baseId: string, value: string): NavigationMenuIds {
  const safe = value.replaceAll(/[^a-zA-Z0-9_-]/gu, '-');
  return {
    triggerId: `${baseId}-trigger-${safe}`,
    contentId: `${baseId}-content-${safe}`,
  };
}

export function isNavigationMenuOpen(state: NavigationMenuState, value: string): boolean {
  return state.openValue === value;
}

export interface NavigationMenuRootPartProps {
  'data-kavo-navigation-menu': '';
}

export function getNavigationMenuRootProps(): NavigationMenuRootPartProps {
  return { 'data-kavo-navigation-menu': '' };
}

export function getNavigationMenuListProps(): { 'data-kavo-navigation-menu-list': '' } {
  return { 'data-kavo-navigation-menu-list': '' };
}

export interface NavigationMenuItemPartProps {
  'data-kavo-navigation-menu-item': '';
  'data-state': 'open' | 'closed';
}

export function getNavigationMenuItemProps(
  state: NavigationMenuState,
  value: string,
): NavigationMenuItemPartProps {
  return {
    'data-kavo-navigation-menu-item': '',
    'data-state': isNavigationMenuOpen(state, value) ? 'open' : 'closed',
  };
}

export interface NavigationMenuTriggerPartProps {
  type: 'button';
  id: string;
  'aria-expanded': 'true' | 'false';
  'aria-controls': string;
  'data-kavo-navigation-menu-trigger': '';
  'data-kavo-collection-item': '';
  'data-value': string;
  'data-state': 'open' | 'closed';
}

export function getNavigationMenuTriggerProps(
  state: NavigationMenuState,
  value: string,
  ids: NavigationMenuIds,
): NavigationMenuTriggerPartProps {
  return {
    type: 'button',
    id: ids.triggerId,
    'aria-expanded': isNavigationMenuOpen(state, value) ? 'true' : 'false',
    'aria-controls': ids.contentId,
    'data-kavo-navigation-menu-trigger': '',
    'data-kavo-collection-item': '',
    'data-value': value,
    'data-state': isNavigationMenuOpen(state, value) ? 'open' : 'closed',
  };
}

export interface NavigationMenuContentPartProps {
  role: 'region';
  id: string;
  'aria-labelledby': string;
  'data-kavo-navigation-menu-content': '';
  'data-state': 'open' | 'closed';
}

export function getNavigationMenuContentProps(
  state: NavigationMenuState,
  value: string,
  ids: NavigationMenuIds,
): NavigationMenuContentPartProps {
  return {
    role: 'region',
    id: ids.contentId,
    'aria-labelledby': ids.triggerId,
    'data-kavo-navigation-menu-content': '',
    'data-state': isNavigationMenuOpen(state, value) ? 'open' : 'closed',
  };
}

export function getNavigationMenuLinkProps(): {
  'data-kavo-navigation-menu-link': '';
} {
  return { 'data-kavo-navigation-menu-link': '' };
}
