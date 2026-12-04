import { describe, expect, it } from 'vitest';
import {
  getPaginationEllipsisProps,
  getPaginationItemProps,
  getPaginationLinkProps,
  getPaginationListProps,
  getPaginationRootProps,
} from './contract';

describe('pagination contract', () => {
  it('pagination.nav: names the navigation landmark', () => {
    expect(getPaginationRootProps()).toEqual({
      'data-kavo-pagination': '',
      'aria-label': 'Pagination',
      'data-size': 'md',
    });
    expect(getPaginationRootProps({ label: 'Search results pages', size: 'sm' })).toEqual({
      'data-kavo-pagination': '',
      'aria-label': 'Search results pages',
      'data-size': 'sm',
    });
  });

  it('pagination.current: marks exactly the current page', () => {
    expect(getPaginationLinkProps({ current: true })).toEqual({
      'data-kavo-pagination-link': '',
      'aria-current': 'page',
      'data-current': '',
      'data-disabled': undefined,
    });
    expect(getPaginationLinkProps()['aria-current']).toBeUndefined();
    expect(getPaginationLinkProps({ disabled: true })['data-disabled']).toBe('');
  });

  it('pagination.ellipsis: hides the overflow marker from assistive technology', () => {
    expect(getPaginationEllipsisProps()).toEqual({
      'data-kavo-pagination-ellipsis': '',
      'aria-hidden': true,
    });
  });

  it('pagination.parts: emits list and item hooks', () => {
    expect(getPaginationListProps()).toEqual({ 'data-kavo-pagination-list': '' });
    expect(getPaginationItemProps()).toEqual({ 'data-kavo-pagination-item': '' });
  });
});
