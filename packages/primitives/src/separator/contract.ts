export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface SeparatorState {
  orientation?: SeparatorOrientation;
  decorative?: boolean;
}

export interface SeparatorPartProps {
  role?: 'none' | 'separator';
  'aria-hidden'?: true;
  'aria-orientation'?: 'vertical';
  'data-kavo-separator': '';
  'data-orientation': SeparatorOrientation;
}

export function getSeparatorProps(state: SeparatorState = {}): SeparatorPartProps {
  const orientation = state.orientation ?? 'horizontal';
  const decorative = state.decorative ?? false;

  return {
    role: decorative ? 'none' : orientation === 'vertical' ? 'separator' : undefined,
    'aria-hidden': decorative ? true : undefined,
    'aria-orientation': !decorative && orientation === 'vertical' ? 'vertical' : undefined,
    'data-kavo-separator': '',
    'data-orientation': orientation,
  };
}
