export type SkeletonVariant = 'text' | 'circle' | 'rect';

export interface SkeletonState {
  variant?: SkeletonVariant;
}

export interface SkeletonPartProps {
  'data-kavo-skeleton': '';
  'data-variant': SkeletonVariant;
  'aria-hidden': true;
}

export function getSkeletonProps(state: SkeletonState = {}): SkeletonPartProps {
  return {
    'data-kavo-skeleton': '',
    'data-variant': state.variant ?? 'text',
    'aria-hidden': true,
  };
}
