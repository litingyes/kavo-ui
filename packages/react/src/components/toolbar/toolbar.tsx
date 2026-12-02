import {
  ToolbarButton as PrimitiveToolbarButton,
  ToolbarGroup as PrimitiveToolbarGroup,
  ToolbarInput as PrimitiveToolbarInput,
  ToolbarLink as PrimitiveToolbarLink,
  ToolbarRoot as PrimitiveToolbarRoot,
  ToolbarSeparator as PrimitiveToolbarSeparator,
  type ToolbarButtonProps as PrimitiveToolbarButtonProps,
  type ToolbarGroupProps as PrimitiveToolbarGroupProps,
  type ToolbarInputProps as PrimitiveToolbarInputProps,
  type ToolbarLinkProps as PrimitiveToolbarLinkProps,
  type ToolbarRootProps as PrimitiveToolbarRootProps,
  type ToolbarSeparatorProps as PrimitiveToolbarSeparatorProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ToolbarRootProps = PrimitiveToolbarRootProps;

export const ToolbarRoot = React.forwardRef<HTMLDivElement, ToolbarRootProps>(function ToolbarRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveToolbarRoot ref={ref} className={cx('kavo-toolbar', className)} {...props} />;
});

ToolbarRoot.displayName = 'Toolbar.Root';

export type ToolbarButtonProps = PrimitiveToolbarButtonProps;

export const ToolbarButton = React.forwardRef<HTMLButtonElement, ToolbarButtonProps>(
  function ToolbarButton({ className, ...props }, ref) {
    return (
      <PrimitiveToolbarButton
        ref={ref}
        className={cx('kavo-toolbar-button', className)}
        {...props}
      />
    );
  },
);

ToolbarButton.displayName = 'Toolbar.Button';

export type ToolbarLinkProps = PrimitiveToolbarLinkProps;

export const ToolbarLink = React.forwardRef<HTMLAnchorElement, ToolbarLinkProps>(
  function ToolbarLink({ className, ...props }, ref) {
    return (
      <PrimitiveToolbarLink ref={ref} className={cx('kavo-toolbar-link', className)} {...props} />
    );
  },
);

ToolbarLink.displayName = 'Toolbar.Link';

export type ToolbarGroupProps = PrimitiveToolbarGroupProps;

export const ToolbarGroup = React.forwardRef<HTMLDivElement, ToolbarGroupProps>(
  function ToolbarGroup({ className, ...props }, ref) {
    return (
      <PrimitiveToolbarGroup ref={ref} className={cx('kavo-toolbar-group', className)} {...props} />
    );
  },
);

ToolbarGroup.displayName = 'Toolbar.Group';

export type ToolbarInputProps = PrimitiveToolbarInputProps;

export const ToolbarInput = React.forwardRef<HTMLInputElement, ToolbarInputProps>(
  function ToolbarInput({ className, ...props }, ref) {
    return (
      <PrimitiveToolbarInput ref={ref} className={cx('kavo-toolbar-input', className)} {...props} />
    );
  },
);

ToolbarInput.displayName = 'Toolbar.Input';

export type ToolbarSeparatorProps = PrimitiveToolbarSeparatorProps;

export const ToolbarSeparator = React.forwardRef<HTMLDivElement, ToolbarSeparatorProps>(
  function ToolbarSeparator({ className, ...props }, ref) {
    return (
      <PrimitiveToolbarSeparator
        ref={ref}
        className={cx('kavo-toolbar-separator', className)}
        {...props}
      />
    );
  },
);

ToolbarSeparator.displayName = 'Toolbar.Separator';

export const Toolbar = {
  Root: ToolbarRoot,
  Button: ToolbarButton,
  Link: ToolbarLink,
  Group: ToolbarGroup,
  Input: ToolbarInput,
  Separator: ToolbarSeparator,
};
