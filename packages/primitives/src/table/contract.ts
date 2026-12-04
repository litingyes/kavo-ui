export type TableDensity = 'sm' | 'md' | 'lg';
export type TableSortDirection = 'ascending' | 'descending';
export type TableHeadScope = 'col' | 'row' | 'colgroup' | 'rowgroup';

export interface TableRootState {
  density?: TableDensity;
  striped?: boolean;
  stickyHeader?: boolean;
}

export interface TableRootPartProps {
  'data-kavo-table': '';
  'data-density': TableDensity;
  'data-striped'?: '';
  'data-sticky-header'?: '';
}

export function getTableRootProps(state: TableRootState = {}): TableRootPartProps {
  return {
    'data-kavo-table': '',
    'data-density': state.density ?? 'md',
    'data-striped': state.striped ? '' : undefined,
    'data-sticky-header': state.stickyHeader ? '' : undefined,
  };
}

export interface TableViewportState {
  label: string;
}

export interface TableViewportPartProps {
  'data-kavo-table-viewport': '';
  role: 'region';
  'aria-label': string;
  tabIndex: 0;
}

export function getTableViewportProps(state: TableViewportState): TableViewportPartProps {
  return {
    'data-kavo-table-viewport': '',
    role: 'region',
    'aria-label': state.label,
    tabIndex: 0,
  };
}

export interface TableCaptionPartProps {
  'data-kavo-table-caption': '';
}

export function getTableCaptionProps(): TableCaptionPartProps {
  return { 'data-kavo-table-caption': '' };
}

export interface TableHeaderPartProps {
  'data-kavo-table-header': '';
}

export function getTableHeaderProps(): TableHeaderPartProps {
  return { 'data-kavo-table-header': '' };
}

export interface TableBodyPartProps {
  'data-kavo-table-body': '';
}

export function getTableBodyProps(): TableBodyPartProps {
  return { 'data-kavo-table-body': '' };
}

export interface TableFooterPartProps {
  'data-kavo-table-footer': '';
}

export function getTableFooterProps(): TableFooterPartProps {
  return { 'data-kavo-table-footer': '' };
}

export interface TableRowState {
  selected?: boolean;
}

export interface TableRowPartProps {
  'data-kavo-table-row': '';
  'data-state'?: 'selected';
}

export function getTableRowProps(state: TableRowState = {}): TableRowPartProps {
  return {
    'data-kavo-table-row': '',
    'data-state': state.selected ? 'selected' : undefined,
  };
}

export interface TableHeadState {
  scope?: TableHeadScope;
  sort?: TableSortDirection;
  sortable?: boolean;
}

export interface TableHeadPartProps {
  'data-kavo-table-head': '';
  scope: TableHeadScope;
  'aria-sort'?: 'none' | TableSortDirection;
}

export function getTableHeadProps(state: TableHeadState = {}): TableHeadPartProps {
  const scope = state.scope ?? 'col';
  const sortable = state.sortable ?? false;

  return {
    'data-kavo-table-head': '',
    scope,
    'aria-sort': sortable ? (state.sort ?? 'none') : undefined,
  };
}

export interface TableCellPartProps {
  'data-kavo-table-cell': '';
}

export function getTableCellProps(): TableCellPartProps {
  return { 'data-kavo-table-cell': '' };
}

export interface TableSortButtonState {
  sort?: TableSortDirection;
}

export interface TableSortButtonPartProps {
  type: 'button';
  'data-kavo-table-sort': '';
  'data-sort': 'none' | TableSortDirection;
}

export function getTableSortButtonProps(
  state: TableSortButtonState = {},
): TableSortButtonPartProps {
  return {
    type: 'button',
    'data-kavo-table-sort': '',
    'data-sort': state.sort ?? 'none',
  };
}

export interface TableSortIndicatorPartProps {
  'data-kavo-table-sort-indicator': '';
  'aria-hidden': true;
}

export function getTableSortIndicatorProps(): TableSortIndicatorPartProps {
  return { 'data-kavo-table-sort-indicator': '', 'aria-hidden': true };
}
