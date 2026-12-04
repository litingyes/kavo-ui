/* oxlint-disable typescript/no-unsafe-type-assertion -- the ref follows the element selected by current/href/disabled. */
import type { DataAttributes } from '@kavo-ui/core';
import {
  getPaginationEllipsisProps,
  getPaginationItemProps,
  getPaginationLinkProps,
  getPaginationListProps,
  getPaginationRootProps,
  type PaginationSize,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface PaginationRootProps extends React.HTMLAttributes<HTMLElement>, DataAttributes {
  label?: string;
  size?: PaginationSize;
}

export const PaginationRoot = React.forwardRef<HTMLElement, PaginationRootProps>(
  function PaginationRoot({ label = 'Pagination', size = 'md', ...props }, ref) {
    return <nav ref={ref} {...getPaginationRootProps({ label, size })} {...props} />;
  },
);

PaginationRoot.displayName = 'Pagination.Root';

export type PaginationListProps = React.HTMLAttributes<HTMLUListElement> & DataAttributes;

export const PaginationList = React.forwardRef<HTMLUListElement, PaginationListProps>(
  function PaginationList(props, ref) {
    return <ul ref={ref} {...getPaginationListProps()} {...props} />;
  },
);

PaginationList.displayName = 'Pagination.List';

export type PaginationItemProps = React.HTMLAttributes<HTMLLIElement> & DataAttributes;

export const PaginationItem = React.forwardRef<HTMLLIElement, PaginationItemProps>(
  function PaginationItem(props, ref) {
    return <li ref={ref} {...getPaginationItemProps()} {...props} />;
  },
);

PaginationItem.displayName = 'Pagination.Item';

export interface PaginationLinkProps extends React.HTMLAttributes<HTMLElement> {
  current?: boolean;
  disabled?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const PaginationLink = React.forwardRef<HTMLElement, PaginationLinkProps>(
  function PaginationLink(
    { current = false, disabled = false, href, type = 'button', children, ...props },
    ref,
  ) {
    const linkProps = getPaginationLinkProps({ current, disabled });

    if (current) {
      return (
        <span ref={ref} {...linkProps} {...props}>
          {children}
        </span>
      );
    }

    if (disabled || !href) {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type={type}
          disabled={disabled}
          {...linkProps}
          {...props}
        >
          {children}
        </button>
      );
    }

    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...linkProps} {...props}>
        {children}
      </a>
    );
  },
);

PaginationLink.displayName = 'Pagination.Link';

export type PaginationEllipsisProps = React.HTMLAttributes<HTMLSpanElement> & DataAttributes;

export const PaginationEllipsis = React.forwardRef<HTMLSpanElement, PaginationEllipsisProps>(
  function PaginationEllipsis({ children = '\u2026', ...props }, ref) {
    return (
      <span ref={ref} {...getPaginationEllipsisProps()} {...props}>
        {children}
      </span>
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
};
