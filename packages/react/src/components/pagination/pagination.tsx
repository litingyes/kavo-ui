import type { Pagination as PrimitivePagination } from '../../unstyled';
import {
  PaginationEllipsis as PrimitivePaginationEllipsis,
  PaginationItem as PrimitivePaginationItem,
  PaginationLink as PrimitivePaginationLink,
  PaginationList as PrimitivePaginationList,
  PaginationRoot as PrimitivePaginationRoot,
  type PaginationEllipsisProps as PrimitivePaginationEllipsisProps,
  type PaginationItemProps as PrimitivePaginationItemProps,
  type PaginationLinkProps as PrimitivePaginationLinkProps,
  type PaginationListProps as PrimitivePaginationListProps,
  type PaginationRootProps as PrimitivePaginationRootProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type PaginationRootProps = PrimitivePaginationRootProps;

export const PaginationRoot = React.forwardRef<HTMLElement, PaginationRootProps>(
  function PaginationRoot({ className, ...props }, ref) {
    return (
      <PrimitivePaginationRoot ref={ref} className={cx('kavo-pagination', className)} {...props} />
    );
  },
);

PaginationRoot.displayName = 'Pagination.Root';

export type PaginationListProps = PrimitivePaginationListProps;

export const PaginationList = React.forwardRef<HTMLUListElement, PaginationListProps>(
  function PaginationList({ className, ...props }, ref) {
    return (
      <PrimitivePaginationList
        ref={ref}
        className={cx('kavo-pagination-list', className)}
        {...props}
      />
    );
  },
);

PaginationList.displayName = 'Pagination.List';

export type PaginationItemProps = PrimitivePaginationItemProps;

export const PaginationItem = React.forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem({ className, ...props }, ref) {
    return (
      <PrimitivePaginationItem
        ref={ref}
        className={cx('kavo-pagination-item', className)}
        {...props}
      />
    );
  },
);

PaginationItem.displayName = 'Pagination.Item';

export type PaginationLinkProps = PrimitivePaginationLinkProps;

export const PaginationLink = React.forwardRef<HTMLElement, PaginationLinkProps>(
  function PaginationLink({ className, ...props }, ref) {
    return (
      <PrimitivePaginationLink
        ref={ref}
        className={cx('kavo-pagination-link', className)}
        {...props}
      />
    );
  },
);

PaginationLink.displayName = 'Pagination.Link';

export type PaginationEllipsisProps = PrimitivePaginationEllipsisProps;

export const PaginationEllipsis = React.forwardRef<HTMLSpanElement, PaginationEllipsisProps>(
  function PaginationEllipsis({ className, ...props }, ref) {
    return (
      <PrimitivePaginationEllipsis
        ref={ref}
        className={cx('kavo-pagination-ellipsis', className)}
        {...props}
      />
    );
  },
);

PaginationEllipsis.displayName = 'Pagination.Ellipsis';

export const Pagination = {
  Root: PaginationRoot,
  List: PaginationList,
  Item: PaginationItem,
  Link: PaginationLink,
  Ellipsis: PaginationEllipsis,
} satisfies typeof PrimitivePagination;
