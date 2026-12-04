import type { Breadcrumb as PrimitiveBreadcrumb } from '../../unstyled';
import {
  BreadcrumbItem as PrimitiveBreadcrumbItem,
  BreadcrumbLink as PrimitiveBreadcrumbLink,
  BreadcrumbList as PrimitiveBreadcrumbList,
  BreadcrumbPage as PrimitiveBreadcrumbPage,
  BreadcrumbRoot as PrimitiveBreadcrumbRoot,
  BreadcrumbSeparator as PrimitiveBreadcrumbSeparator,
  type BreadcrumbItemProps as PrimitiveBreadcrumbItemProps,
  type BreadcrumbLinkProps as PrimitiveBreadcrumbLinkProps,
  type BreadcrumbListProps as PrimitiveBreadcrumbListProps,
  type BreadcrumbPageProps as PrimitiveBreadcrumbPageProps,
  type BreadcrumbRootProps as PrimitiveBreadcrumbRootProps,
  type BreadcrumbSeparatorProps as PrimitiveBreadcrumbSeparatorProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type BreadcrumbRootProps = PrimitiveBreadcrumbRootProps;

export const BreadcrumbRoot = React.forwardRef<HTMLElement, BreadcrumbRootProps>(
  function BreadcrumbRoot({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbRoot ref={ref} className={cx('kavo-breadcrumb', className)} {...props} />
    );
  },
);

BreadcrumbRoot.displayName = 'Breadcrumb.Root';

export type BreadcrumbListProps = PrimitiveBreadcrumbListProps;

export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  function BreadcrumbList({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbList
        ref={ref}
        className={cx('kavo-breadcrumb-list', className)}
        {...props}
      />
    );
  },
);

BreadcrumbList.displayName = 'Breadcrumb.List';

export type BreadcrumbItemProps = PrimitiveBreadcrumbItemProps;

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbItem
        ref={ref}
        className={cx('kavo-breadcrumb-item', className)}
        {...props}
      />
    );
  },
);

BreadcrumbItem.displayName = 'Breadcrumb.Item';

export type BreadcrumbLinkProps = PrimitiveBreadcrumbLinkProps;

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbLink
        ref={ref}
        className={cx('kavo-breadcrumb-link', className)}
        {...props}
      />
    );
  },
);

BreadcrumbLink.displayName = 'Breadcrumb.Link';

export type BreadcrumbPageProps = PrimitiveBreadcrumbPageProps;

export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  function BreadcrumbPage({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbPage
        ref={ref}
        className={cx('kavo-breadcrumb-page', className)}
        {...props}
      />
    );
  },
);

BreadcrumbPage.displayName = 'Breadcrumb.Page';

export type BreadcrumbSeparatorProps = PrimitiveBreadcrumbSeparatorProps;

export const BreadcrumbSeparator = React.forwardRef<HTMLSpanElement, BreadcrumbSeparatorProps>(
  function BreadcrumbSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveBreadcrumbSeparator
        ref={ref}
        className={cx('kavo-breadcrumb-separator', className)}
        {...props}
      />
    );
  },
);

BreadcrumbSeparator.displayName = 'Breadcrumb.Separator';

export const Breadcrumb = {
  Root: BreadcrumbRoot,
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Page: BreadcrumbPage,
  Separator: BreadcrumbSeparator,
} satisfies typeof PrimitiveBreadcrumb;
