import type { DataAttributes } from '@kavo-ui/core';
import {
  getBreadcrumbItemProps,
  getBreadcrumbLinkProps,
  getBreadcrumbListProps,
  getBreadcrumbPageProps,
  getBreadcrumbRootProps,
  getBreadcrumbSeparatorProps,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface BreadcrumbRootProps extends React.HTMLAttributes<HTMLElement>, DataAttributes {
  label?: string;
}

export const BreadcrumbRoot = React.forwardRef<HTMLElement, BreadcrumbRootProps>(
  function BreadcrumbRoot({ label = 'Breadcrumb', ...props }, ref) {
    return <nav ref={ref} {...getBreadcrumbRootProps({ label })} {...props} />;
  },
);

BreadcrumbRoot.displayName = 'Breadcrumb.Root';

export type BreadcrumbListProps = React.HTMLAttributes<HTMLOListElement> & DataAttributes;

export const BreadcrumbList = React.forwardRef<HTMLOListElement, BreadcrumbListProps>(
  function BreadcrumbList(props, ref) {
    return <ol ref={ref} {...getBreadcrumbListProps()} {...props} />;
  },
);

BreadcrumbList.displayName = 'Breadcrumb.List';

export type BreadcrumbItemProps = React.HTMLAttributes<HTMLLIElement> & DataAttributes;

export const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemProps>(
  function BreadcrumbItem(props, ref) {
    return <li ref={ref} {...getBreadcrumbItemProps()} {...props} />;
  },
);

BreadcrumbItem.displayName = 'Breadcrumb.Item';

export interface BreadcrumbLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const BreadcrumbLink = React.forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ children, ...props }, ref) {
    return (
      <a ref={ref} {...getBreadcrumbLinkProps()} {...props}>
        {children}
      </a>
    );
  },
);

BreadcrumbLink.displayName = 'Breadcrumb.Link';

export type BreadcrumbPageProps = React.HTMLAttributes<HTMLSpanElement> & DataAttributes;

export const BreadcrumbPage = React.forwardRef<HTMLSpanElement, BreadcrumbPageProps>(
  function BreadcrumbPage(props, ref) {
    return <span ref={ref} {...getBreadcrumbPageProps()} {...props} />;
  },
);

BreadcrumbPage.displayName = 'Breadcrumb.Page';

export type BreadcrumbSeparatorProps = React.HTMLAttributes<HTMLSpanElement> & DataAttributes;

export const BreadcrumbSeparator = React.forwardRef<HTMLSpanElement, BreadcrumbSeparatorProps>(
  function BreadcrumbSeparator({ children = '/', ...props }, ref) {
    return (
      <span ref={ref} {...getBreadcrumbSeparatorProps()} {...props}>
        {children}
      </span>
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
};
