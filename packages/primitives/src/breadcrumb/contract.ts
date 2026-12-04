export interface BreadcrumbRootState {
  label?: string;
}

export interface BreadcrumbRootPartProps {
  'data-kavo-breadcrumb': '';
  'aria-label': string;
}

export function getBreadcrumbRootProps(state: BreadcrumbRootState = {}): BreadcrumbRootPartProps {
  return {
    'data-kavo-breadcrumb': '',
    'aria-label': state.label ?? 'Breadcrumb',
  };
}

export interface BreadcrumbListPartProps {
  'data-kavo-breadcrumb-list': '';
}

export function getBreadcrumbListProps(): BreadcrumbListPartProps {
  return { 'data-kavo-breadcrumb-list': '' };
}

export interface BreadcrumbItemPartProps {
  'data-kavo-breadcrumb-item': '';
}

export function getBreadcrumbItemProps(): BreadcrumbItemPartProps {
  return { 'data-kavo-breadcrumb-item': '' };
}

export interface BreadcrumbLinkPartProps {
  'data-kavo-breadcrumb-link': '';
}

export function getBreadcrumbLinkProps(): BreadcrumbLinkPartProps {
  return { 'data-kavo-breadcrumb-link': '' };
}

export interface BreadcrumbPagePartProps {
  'data-kavo-breadcrumb-page': '';
  'aria-current': 'page';
}

export function getBreadcrumbPageProps(): BreadcrumbPagePartProps {
  return { 'data-kavo-breadcrumb-page': '', 'aria-current': 'page' };
}

export interface BreadcrumbSeparatorPartProps {
  'data-kavo-breadcrumb-separator': '';
  'aria-hidden': true;
}

export function getBreadcrumbSeparatorProps(): BreadcrumbSeparatorPartProps {
  return { 'data-kavo-breadcrumb-separator': '', 'aria-hidden': true };
}
