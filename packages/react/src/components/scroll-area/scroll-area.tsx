import {
  ScrollAreaContent as PrimitiveScrollAreaContent,
  ScrollAreaCorner as PrimitiveScrollAreaCorner,
  ScrollAreaRoot as PrimitiveScrollAreaRoot,
  ScrollAreaScrollbar as PrimitiveScrollAreaScrollbar,
  ScrollAreaThumb as PrimitiveScrollAreaThumb,
  ScrollAreaViewport as PrimitiveScrollAreaViewport,
  type ScrollAreaContentProps as PrimitiveScrollAreaContentProps,
  type ScrollAreaCornerProps as PrimitiveScrollAreaCornerProps,
  type ScrollAreaRootProps as PrimitiveScrollAreaRootProps,
  type ScrollAreaScrollbarProps as PrimitiveScrollAreaScrollbarProps,
  type ScrollAreaThumbProps as PrimitiveScrollAreaThumbProps,
  type ScrollAreaViewportProps as PrimitiveScrollAreaViewportProps,
} from '../../unstyled';
import * as React from 'react';
import { cx } from '../../utils/cx';

export type ScrollAreaRootProps = PrimitiveScrollAreaRootProps;

export const ScrollAreaRoot = React.forwardRef<HTMLDivElement, ScrollAreaRootProps>(
  function ScrollAreaRoot({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaRoot ref={ref} className={cx('kavo-scroll-area', className)} {...props} />
    );
  },
);

ScrollAreaRoot.displayName = 'ScrollArea.Root';

export type ScrollAreaViewportProps = PrimitiveScrollAreaViewportProps;

export const ScrollAreaViewport = React.forwardRef<HTMLDivElement, ScrollAreaViewportProps>(
  function ScrollAreaViewport({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaViewport
        ref={ref}
        className={cx('kavo-scroll-area-viewport', className)}
        {...props}
      />
    );
  },
);

ScrollAreaViewport.displayName = 'ScrollArea.Viewport';

export type ScrollAreaContentProps = PrimitiveScrollAreaContentProps;

export const ScrollAreaContent = React.forwardRef<HTMLDivElement, ScrollAreaContentProps>(
  function ScrollAreaContent({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaContent
        ref={ref}
        className={cx('kavo-scroll-area-content', className)}
        {...props}
      />
    );
  },
);

ScrollAreaContent.displayName = 'ScrollArea.Content';

export type ScrollAreaScrollbarProps = PrimitiveScrollAreaScrollbarProps;

export const ScrollAreaScrollbar = React.forwardRef<HTMLDivElement, ScrollAreaScrollbarProps>(
  function ScrollAreaScrollbar({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaScrollbar
        ref={ref}
        className={cx('kavo-scroll-area-scrollbar', className)}
        {...props}
      />
    );
  },
);

ScrollAreaScrollbar.displayName = 'ScrollArea.Scrollbar';

export type ScrollAreaThumbProps = PrimitiveScrollAreaThumbProps;

export const ScrollAreaThumb = React.forwardRef<HTMLDivElement, ScrollAreaThumbProps>(
  function ScrollAreaThumb({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaThumb
        ref={ref}
        className={cx('kavo-scroll-area-thumb', className)}
        {...props}
      />
    );
  },
);

ScrollAreaThumb.displayName = 'ScrollArea.Thumb';

export type ScrollAreaCornerProps = PrimitiveScrollAreaCornerProps;

export const ScrollAreaCorner = React.forwardRef<HTMLDivElement, ScrollAreaCornerProps>(
  function ScrollAreaCorner({ className, ...props }, ref) {
    return (
      <PrimitiveScrollAreaCorner
        ref={ref}
        className={cx('kavo-scroll-area-corner', className)}
        {...props}
      />
    );
  },
);

ScrollAreaCorner.displayName = 'ScrollArea.Corner';

export const ScrollArea = {
  Root: ScrollAreaRoot,
  Viewport: ScrollAreaViewport,
  Content: ScrollAreaContent,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Corner: ScrollAreaCorner,
};
