import {
  TableBody as PrimitiveTableBody,
  TableCaption as PrimitiveTableCaption,
  TableCell as PrimitiveTableCell,
  TableFooter as PrimitiveTableFooter,
  TableHead as PrimitiveTableHead,
  TableHeader as PrimitiveTableHeader,
  TableRoot as PrimitiveTableRoot,
  TableRow as PrimitiveTableRow,
  TableViewport as PrimitiveTableViewport,
  type TableBodyProps as PrimitiveTableBodyProps,
  type TableCaptionProps as PrimitiveTableCaptionProps,
  type TableCellProps as PrimitiveTableCellProps,
  type TableFooterProps as PrimitiveTableFooterProps,
  type TableHeadProps as PrimitiveTableHeadProps,
  type TableHeaderProps as PrimitiveTableHeaderProps,
  type TableRootProps as PrimitiveTableRootProps,
  type TableRowProps as PrimitiveTableRowProps,
  type TableViewportProps as PrimitiveTableViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type TableViewportProps = PrimitiveTableViewportProps;

export const TableViewport = React.forwardRef<HTMLDivElement, TableViewportProps>(
  function TableViewport({ className, ...props }, ref) {
    return (
      <PrimitiveTableViewport
        ref={ref}
        className={cx('kavo-table-container', className)}
        {...props}
      />
    );
  },
);

TableViewport.displayName = 'Table.Viewport';

export type TableRootProps = PrimitiveTableRootProps;

export const TableRoot = React.forwardRef<HTMLTableElement, TableRootProps>(function TableRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveTableRoot ref={ref} className={cx('kavo-table', className)} {...props} />;
});

TableRoot.displayName = 'Table.Root';

export type TableCaptionProps = PrimitiveTableCaptionProps;

export const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  function TableCaption({ className, ...props }, ref) {
    return (
      <PrimitiveTableCaption ref={ref} className={cx('kavo-table-caption', className)} {...props} />
    );
  },
);

TableCaption.displayName = 'Table.Caption';

export type TableHeaderProps = PrimitiveTableHeaderProps;

export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  function TableHeader({ className, ...props }, ref) {
    return (
      <PrimitiveTableHeader ref={ref} className={cx('kavo-table-header', className)} {...props} />
    );
  },
);

TableHeader.displayName = 'Table.Header';

export type TableBodyProps = PrimitiveTableBodyProps;

export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  function TableBody({ className, ...props }, ref) {
    return <PrimitiveTableBody ref={ref} className={cx('kavo-table-body', className)} {...props} />;
  },
);

TableBody.displayName = 'Table.Body';

export type TableFooterProps = PrimitiveTableFooterProps;

export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  function TableFooter({ className, ...props }, ref) {
    return (
      <PrimitiveTableFooter ref={ref} className={cx('kavo-table-footer', className)} {...props} />
    );
  },
);

TableFooter.displayName = 'Table.Footer';

export type TableRowProps = PrimitiveTableRowProps;

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { className, ...props },
  ref,
) {
  return <PrimitiveTableRow ref={ref} className={cx('kavo-table-row', className)} {...props} />;
});

TableRow.displayName = 'Table.Row';

export type TableHeadProps = PrimitiveTableHeadProps;

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(function TableHead(
  { className, ...props },
  ref,
) {
  return <PrimitiveTableHead ref={ref} className={cx('kavo-table-head', className)} {...props} />;
});

TableHead.displayName = 'Table.Head';

export type TableCellProps = PrimitiveTableCellProps;

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { className, ...props },
  ref,
) {
  return <PrimitiveTableCell ref={ref} className={cx('kavo-table-cell', className)} {...props} />;
});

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
