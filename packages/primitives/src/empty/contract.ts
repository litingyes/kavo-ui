export interface EmptyRootState {
  announce?: boolean;
}

export interface EmptyRootPartProps {
  'data-kavo-empty': '';
  role?: 'status';
}

export function getEmptyRootProps(state: EmptyRootState = {}): EmptyRootPartProps {
  return {
    'data-kavo-empty': '',
    role: state.announce ? 'status' : undefined,
  };
}

export interface EmptyMediaPartProps {
  'data-kavo-empty-media': '';
  'aria-hidden': true;
}

export function getEmptyMediaProps(): EmptyMediaPartProps {
  return { 'data-kavo-empty-media': '', 'aria-hidden': true };
}

export interface EmptyTitlePartProps {
  'data-kavo-empty-title': '';
}

export function getEmptyTitleProps(): EmptyTitlePartProps {
  return { 'data-kavo-empty-title': '' };
}

export interface EmptyDescriptionPartProps {
  'data-kavo-empty-description': '';
}

export function getEmptyDescriptionProps(): EmptyDescriptionPartProps {
  return { 'data-kavo-empty-description': '' };
}

export interface EmptyActionsPartProps {
  'data-kavo-empty-actions': '';
}

export function getEmptyActionsProps(): EmptyActionsPartProps {
  return { 'data-kavo-empty-actions': '' };
}
