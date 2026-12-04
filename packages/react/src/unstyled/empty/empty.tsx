import type { DataAttributes } from '@kavo-ui/core';
import {
  getEmptyActionsProps,
  getEmptyDescriptionProps,
  getEmptyMediaProps,
  getEmptyRootProps,
  getEmptyTitleProps,
} from '@kavo-ui/primitives';
import * as React from 'react';

export interface EmptyRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  announce?: boolean;
}

export const EmptyRoot = React.forwardRef<HTMLDivElement, EmptyRootProps>(function EmptyRoot(
  { announce = false, ...props },
  ref,
) {
  return <div ref={ref} {...getEmptyRootProps({ announce })} {...props} />;
});

EmptyRoot.displayName = 'Empty.Root';

export type EmptyMediaProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const EmptyMedia = React.forwardRef<HTMLDivElement, EmptyMediaProps>(
  function EmptyMedia(props, ref) {
    return <div ref={ref} {...getEmptyMediaProps()} {...props} />;
  },
);

EmptyMedia.displayName = 'Empty.Media';

export interface EmptyTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 2 | 3 | 4 | 5 | 6;
}

export const EmptyTitle = React.forwardRef<HTMLHeadingElement, EmptyTitleProps>(function EmptyTitle(
  { level = 3, ...props },
  ref,
) {
  const tag = `h${level}`;
  return React.createElement(tag, { ref, ...getEmptyTitleProps(), ...props });
});

EmptyTitle.displayName = 'Empty.Title';

export type EmptyDescriptionProps = React.HTMLAttributes<HTMLParagraphElement> & DataAttributes;

export const EmptyDescription = React.forwardRef<HTMLParagraphElement, EmptyDescriptionProps>(
  function EmptyDescription(props, ref) {
    return <p ref={ref} {...getEmptyDescriptionProps()} {...props} />;
  },
);

EmptyDescription.displayName = 'Empty.Description';

export type EmptyActionsProps = React.HTMLAttributes<HTMLDivElement> & DataAttributes;

export const EmptyActions = React.forwardRef<HTMLDivElement, EmptyActionsProps>(
  function EmptyActions(props, ref) {
    return <div ref={ref} {...getEmptyActionsProps()} {...props} />;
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
