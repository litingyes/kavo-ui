import { describe, expect, it } from 'vitest';
import {
  getBreadcrumbItemProps,
  getBreadcrumbLinkProps,
  getBreadcrumbListProps,
  getBreadcrumbPageProps,
  getBreadcrumbRootProps,
  getBreadcrumbSeparatorProps,
} from './contract';

describe('breadcrumb contract', () => {
  it('breadcrumb.nav: names the navigation landmark', () => {
    expect(getBreadcrumbRootProps()).toEqual({
      'data-kavo-breadcrumb': '',
      'aria-label': 'Breadcrumb',
    });
    expect(getBreadcrumbRootProps({ label: 'You are here' })['aria-label']).toBe('You are here');
  });

  it('breadcrumb.current: marks the current page', () => {
    expect(getBreadcrumbPageProps()).toEqual({
      'data-kavo-breadcrumb-page': '',
      'aria-current': 'page',
    });
  });

  it('breadcrumb.separator: hides the divider from assistive technology', () => {
    expect(getBreadcrumbSeparatorProps()).toEqual({
      'data-kavo-breadcrumb-separator': '',
      'aria-hidden': true,
    });
  });

  it('breadcrumb.parts: emits list, item and link hooks', () => {
    expect(getBreadcrumbListProps()).toEqual({ 'data-kavo-breadcrumb-list': '' });
    expect(getBreadcrumbItemProps()).toEqual({ 'data-kavo-breadcrumb-item': '' });
    expect(getBreadcrumbLinkProps()).toEqual({ 'data-kavo-breadcrumb-link': '' });
  });
});
