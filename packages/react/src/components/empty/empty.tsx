import {
  EmptyActions as PrimitiveEmptyActions,
  EmptyDescription as PrimitiveEmptyDescription,
  EmptyMedia as PrimitiveEmptyMedia,
  EmptyRoot as PrimitiveEmptyRoot,
  EmptyTitle as PrimitiveEmptyTitle,
  type EmptyActionsProps as PrimitiveEmptyActionsProps,
  type EmptyDescriptionProps as PrimitiveEmptyDescriptionProps,
  type EmptyMediaProps as PrimitiveEmptyMediaProps,
  type EmptyRootProps as PrimitiveEmptyRootProps,
  type EmptyTitleProps as PrimitiveEmptyTitleProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type EmptyRootProps = PrimitiveEmptyRootProps;

export const EmptyRoot = React.forwardRef<HTMLDivElement, EmptyRootProps>(function EmptyRoot(
  { className, ...props },
  ref,
) {
  return <PrimitiveEmptyRoot ref={ref} className={cx('kavo-empty', className)} {...props} />;
});

EmptyRoot.displayName = 'Empty.Root';

export type EmptyMediaProps = PrimitiveEmptyMediaProps;

export const EmptyMedia = React.forwardRef<HTMLDivElement, EmptyMediaProps>(function EmptyMedia(
  { className, ...props },
  ref,
) {
  return <PrimitiveEmptyMedia ref={ref} className={cx('kavo-empty-media', className)} {...props} />;
});

EmptyMedia.displayName = 'Empty.Media';

export type EmptyTitleProps = PrimitiveEmptyTitleProps;

export const EmptyTitle = React.forwardRef<HTMLHeadingElement, EmptyTitleProps>(function EmptyTitle(
  { className, ...props },
  ref,
) {
  return <PrimitiveEmptyTitle ref={ref} className={cx('kavo-empty-title', className)} {...props} />;
});

EmptyTitle.displayName = 'Empty.Title';

export type EmptyDescriptionProps = PrimitiveEmptyDescriptionProps;

export const EmptyDescription = React.forwardRef<HTMLParagraphElement, EmptyDescriptionProps>(
  function EmptyDescription({ className, ...props }, ref) {
    return (
      <PrimitiveEmptyDescription
        ref={ref}
        className={cx('kavo-empty-description', className)}
        {...props}
      />
    );
  },
);

EmptyDescription.displayName = 'Empty.Description';

export type EmptyActionsProps = PrimitiveEmptyActionsProps;

export const EmptyActions = React.forwardRef<HTMLDivElement, EmptyActionsProps>(
  function EmptyActions({ className, ...props }, ref) {
    return (
      <PrimitiveEmptyActions ref={ref} className={cx('kavo-empty-actions', className)} {...props} />
    );
  },
);

EmptyActions.displayName = 'Empty.Actions';

export const Empty = {
  Root: EmptyRoot,
  Media: EmptyMedia,
  Title: EmptyTitle,
  Description: EmptyDescription,
  Actions: EmptyActions,
};
