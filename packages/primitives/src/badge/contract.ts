export type BadgeVariant = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type BadgeSize = 'sm' | 'md';

export interface BadgeRootState {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export interface BadgeRootPartProps {
  'data-kavo-badge': '';
  'data-variant': BadgeVariant;
  'data-size': BadgeSize;
}

export function getBadgeRootProps(state: BadgeRootState = {}): BadgeRootPartProps {
  return {
    'data-kavo-badge': '',
    'data-variant': state.variant ?? 'neutral',
    'data-size': state.size ?? 'md',
  };
}

export interface BadgeDotPartProps {
  'data-kavo-badge-dot': '';
  'aria-hidden': true;
}

export function getBadgeDotProps(): BadgeDotPartProps {
  return { 'data-kavo-badge-dot': '', 'aria-hidden': true };
}
