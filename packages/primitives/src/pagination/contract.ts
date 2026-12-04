export type PaginationSize = 'sm' | 'md' | 'lg';

export interface PaginationRootState {
  label?: string;
  size?: PaginationSize;
}

export interface PaginationRootPartProps {
  'data-kavo-pagination': '';
  'aria-label': string;
  'data-size': PaginationSize;
}

export function getPaginationRootProps(state: PaginationRootState = {}): PaginationRootPartProps {
  return {
    'data-kavo-pagination': '',
    'aria-label': state.label ?? 'Pagination',
    'data-size': state.size ?? 'md',
  };
}

export interface PaginationListPartProps {
  'data-kavo-pagination-list': '';
}

export function getPaginationListProps(): PaginationListPartProps {
  return { 'data-kavo-pagination-list': '' };
}

export interface PaginationItemPartProps {
  'data-kavo-pagination-item': '';
}

export function getPaginationItemProps(): PaginationItemPartProps {
  return { 'data-kavo-pagination-item': '' };
}

export interface PaginationLinkState {
  current?: boolean;
  disabled?: boolean;
}

export interface PaginationLinkPartProps {
  'data-kavo-pagination-link': '';
  'aria-current'?: 'page';
  'data-current'?: '';
  'data-disabled'?: '';
}

export function getPaginationLinkProps(state: PaginationLinkState = {}): PaginationLinkPartProps {
  return {
    'data-kavo-pagination-link': '',
    'aria-current': state.current ? 'page' : undefined,
    'data-current': state.current ? '' : undefined,
    'data-disabled': state.disabled ? '' : undefined,
  };
}

export interface PaginationEllipsisPartProps {
  'data-kavo-pagination-ellipsis': '';
  'aria-hidden': true;
}

export function getPaginationEllipsisProps(): PaginationEllipsisPartProps {
  return { 'data-kavo-pagination-ellipsis': '', 'aria-hidden': true };
}
