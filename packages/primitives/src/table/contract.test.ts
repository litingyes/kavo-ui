import { describe, expect, it } from 'vitest';
import {
  getTableBodyProps,
  getTableCaptionProps,
  getTableCellProps,
  getTableFooterProps,
  getTableHeadProps,
  getTableHeaderProps,
  getTableRootProps,
  getTableRowProps,
  getTableSortButtonProps,
  getTableSortIndicatorProps,
  getTableViewportProps,
} from './contract';

describe('table contract', () => {
  it('table.viewport: names the scroll region and keeps it keyboard reachable', () => {
    expect(getTableViewportProps({ label: 'Team members' })).toEqual({
      'data-kavo-table-viewport': '',
      role: 'region',
      'aria-label': 'Team members',
      tabIndex: 0,
    });
  });

  it('table.sort: reports sortable columns and direction on the header', () => {
    expect(getTableHeadProps({ sortable: true }).scope).toBe('col');
    expect(getTableHeadProps({ sortable: true })['aria-sort']).toBe('none');
    expect(getTableHeadProps({ sortable: true, sort: 'ascending' })['aria-sort']).toBe('ascending');
    expect(getTableHeadProps({ sortable: false })['aria-sort']).toBeUndefined();
    expect(getTableHeadProps({ scope: 'row' }).scope).toBe('row');
    expect(getTableSortButtonProps({ sort: 'descending' })).toEqual({
      type: 'button',
      'data-kavo-table-sort': '',
      'data-sort': 'descending',
    });
    expect(getTableSortIndicatorProps()['aria-hidden']).toBe(true);
  });

  it('table.selection: exposes selected rows as data state only', () => {
    expect(getTableRowProps({ selected: true })).toEqual({
      'data-kavo-table-row': '',
      'data-state': 'selected',
    });
    expect(getTableRowProps()['data-state']).toBeUndefined();
  });

  it('table.parts: emits every styled section and cell hook', () => {
    expect(getTableRootProps()).toEqual({
      'data-kavo-table': '',
      'data-density': 'md',
      'data-striped': undefined,
      'data-sticky-header': undefined,
    });
    expect(getTableRootProps({ density: 'sm', striped: true, stickyHeader: true })).toEqual({
      'data-kavo-table': '',
      'data-density': 'sm',
      'data-striped': '',
      'data-sticky-header': '',
    });
    expect(getTableCaptionProps()).toEqual({ 'data-kavo-table-caption': '' });
    expect(getTableHeaderProps()).toEqual({ 'data-kavo-table-header': '' });
    expect(getTableBodyProps()).toEqual({ 'data-kavo-table-body': '' });
    expect(getTableFooterProps()).toEqual({ 'data-kavo-table-footer': '' });
    expect(getTableCellProps()).toEqual({ 'data-kavo-table-cell': '' });
  });
});
