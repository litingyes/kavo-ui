import type { DataAttributes } from '@kavo-ui/core';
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
  type TableDensity,
  type TableHeadScope,
  type TableSortDirection,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface TableViewportProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  label: string;
}

export const TableViewport = React.forwardRef<HTMLDivElement, TableViewportProps>(
  function TableViewport({ label, ...props }, ref) {
    return <div ref={ref} {...getTableViewportProps({ label })} {...props} />;
  },
);

TableViewport.displayName = 'Table.Viewport';

export interface TableRootProps
  extends React.TableHTMLAttributes<HTMLTableElement>, DataAttributes {
  density?: TableDensity;
  striped?: boolean;
  stickyHeader?: boolean;
}

export const TableRoot = React.forwardRef<HTMLTableElement, TableRootProps>(function TableRoot(
  { density = 'md', striped = false, stickyHeader = false, ...props },
  ref,
) {
  return <table ref={ref} {...getTableRootProps({ density, striped, stickyHeader })} {...props} />;
});

TableRoot.displayName = 'Table.Root';

export type TableCaptionProps = React.HTMLAttributes<HTMLTableCaptionElement> & DataAttributes;

export const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  function TableCaption(props, ref) {
    return <caption ref={ref} {...getTableCaptionProps()} {...props} />;
  },
);

TableCaption.displayName = 'Table.Caption';

export type TableHeaderProps = React.HTMLAttributes<HTMLTableSectionElement> & DataAttributes;

export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader(props, ref) {
    return <thead ref={ref} {...getTableHeaderProps()} {...props} />;
  },
);

TableHeader.displayName = 'Table.Header';

export type TableBodyProps = React.HTMLAttributes<HTMLTableSectionElement> & DataAttributes;

export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  function TableBody(props, ref) {
    return <tbody ref={ref} {...getTableBodyProps()} {...props} />;
  },
);

TableBody.displayName = 'Table.Body';

export type TableFooterProps = React.HTMLAttributes<HTMLTableSectionElement> & DataAttributes;

export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  function TableFooter(props, ref) {
    return <tfoot ref={ref} {...getTableFooterProps()} {...props} />;
  },
);

TableFooter.displayName = 'Table.Footer';

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement>, DataAttributes {
  selected?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { selected = false, ...props },
  ref,
) {
  return <tr ref={ref} {...getTableRowProps({ selected })} {...props} />;
});

TableRow.displayName = 'Table.Row';

export interface TableHeadProps extends Omit<
  React.ThHTMLAttributes<HTMLTableCellElement>,
  'scope'
> {
  scope?: TableHeadScope;
  sort?: TableSortDirection;
  onSortChange?: (next: TableSortDirection) => void;
}

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { scope = 'col', sort, onSortChange, children, ...props },
  ref,
) {
  const sortable = Boolean(onSortChange);
  const headProps = getTableHeadProps({ scope, sort, sortable });

  return (
    <th ref={ref} {...headProps} {...props}>
      {onSortChange ? (
        <button
          {...getTableSortButtonProps({ sort })}
          onClick={() => {
            onSortChange(sort === 'ascending' ? 'descending' : 'ascending');
          }}
        >
          {children}
          <span {...getTableSortIndicatorProps()} />
        </button>
      ) : (
        children
      )}
    </th>
  );
});

TableHead.displayName = 'Table.Head';

export type TableCellProps = React.TdHTMLAttributes<HTMLTableCellElement> & DataAttributes;

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(props, ref) {
    return <td ref={ref} {...getTableCellProps()} {...props} />;
  },
);

TableCell.displayName = 'Table.Cell';

export const Table = {
  Viewport: TableViewport,
  Root: TableRoot,
  Caption: TableCaption,
  Header: TableHeader,
  Body: TableBody,
  Footer: TableFooter,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
};
