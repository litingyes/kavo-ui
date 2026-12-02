import type { DataAttributes } from '@kavo-ui/core';
import { composeEventHandlers } from '@kavo-ui/core';
import {
  getScrollAreaContentProps,
  getScrollAreaCornerProps,
  getScrollAreaRootProps,
  getScrollAreaScrollbarProps,
  getScrollAreaThumbProps,
  getScrollAreaThumbStyle,
  getScrollAreaViewportProps,
  type ScrollAreaMetrics,
  type ScrollAreaOrientation,
} from '@kavo-ui/primitives';
import * as React from 'react';
import { useComposedRefs } from '../../runtime';
import { ScrollAreaContext, useScrollAreaContext, type ScrollAreaContextValue } from './context';

const EMPTY_METRICS: ScrollAreaMetrics = {
  scrollTop: 0,
  scrollLeft: 0,
  scrollHeight: 0,
  scrollWidth: 0,
  clientHeight: 0,
  clientWidth: 0,
};

export interface ScrollAreaRootProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ScrollAreaRoot = React.forwardRef<HTMLDivElement, ScrollAreaRootProps>(
  function ScrollAreaRoot(props, ref) {
    const viewportRef = React.useRef<HTMLDivElement>(null);
    const [metrics, setMetrics] = React.useState<ScrollAreaMetrics>(EMPTY_METRICS);

    const context = React.useMemo<ScrollAreaContextValue>(
      () => ({ metrics, setMetrics, viewportRef }),
      [metrics],
    );

    return (
      <ScrollAreaContext.Provider value={context}>
        <div ref={ref} {...getScrollAreaRootProps()} {...props} />
      </ScrollAreaContext.Provider>
    );
  },
);

ScrollAreaRoot.displayName = 'ScrollArea.Root';

export interface ScrollAreaViewportProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ScrollAreaViewport = React.forwardRef<HTMLDivElement, ScrollAreaViewportProps>(
  function ScrollAreaViewport({ onScroll, ...props }, ref) {
    const { setMetrics, viewportRef } = useScrollAreaContext('ScrollArea.Viewport');
    const mergedRef = useComposedRefs(ref, viewportRef);

    const update = React.useCallback(() => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      setMetrics({
        scrollTop: viewport.scrollTop,
        scrollLeft: viewport.scrollLeft,
        scrollHeight: viewport.scrollHeight,
        scrollWidth: viewport.scrollWidth,
        clientHeight: viewport.clientHeight,
        clientWidth: viewport.clientWidth,
      });
    }, [setMetrics, viewportRef]);

    React.useEffect(() => {
      update();
      const viewport = viewportRef.current;
      if (!viewport) return;
      const observer =
        typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => update());
      observer?.observe(viewport);
      return () => observer?.disconnect();
    }, [update, viewportRef]);

    return (
      <div
        ref={mergedRef}
        {...getScrollAreaViewportProps()}
        onScroll={composeEventHandlers(onScroll, update)}
        {...props}
      />
    );
  },
);

ScrollAreaViewport.displayName = 'ScrollArea.Viewport';

export interface ScrollAreaContentProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ScrollAreaContent = React.forwardRef<HTMLDivElement, ScrollAreaContentProps>(
  function ScrollAreaContent(props, ref) {
    return <div ref={ref} {...getScrollAreaContentProps()} {...props} />;
  },
);

ScrollAreaContent.displayName = 'ScrollArea.Content';

export interface ScrollAreaScrollbarProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  orientation?: ScrollAreaOrientation;
}

export const ScrollAreaScrollbar = React.forwardRef<HTMLDivElement, ScrollAreaScrollbarProps>(
  function ScrollAreaScrollbar({ orientation = 'vertical', ...props }, ref) {
    const { metrics } = useScrollAreaContext('ScrollArea.Scrollbar');
    const overflows =
      orientation === 'vertical'
        ? metrics.scrollHeight > metrics.clientHeight
        : metrics.scrollWidth > metrics.clientWidth;

    if (!overflows) return null;

    return (
      <div ref={ref} {...getScrollAreaScrollbarProps(orientation)} {...props}>
        <ScrollAreaThumb orientation={orientation} />
      </div>
    );
  },
);

ScrollAreaScrollbar.displayName = 'ScrollArea.Scrollbar';

export interface ScrollAreaThumbProps extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {
  orientation?: ScrollAreaOrientation;
}

export const ScrollAreaThumb = React.forwardRef<HTMLDivElement, ScrollAreaThumbProps>(
  function ScrollAreaThumb({ orientation = 'vertical', style, onPointerDown, ...props }, ref) {
    const { metrics, viewportRef } = useScrollAreaContext('ScrollArea.Thumb');
    const thumbRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useComposedRefs(ref, thumbRef);
    const { size, offset } = getScrollAreaThumbStyle(metrics, orientation);

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      onPointerDown?.(event);
      if (event.defaultPrevented) return;
      const viewport = viewportRef.current;
      const scrollbar = thumbRef.current?.parentElement;
      const thumb = thumbRef.current;
      if (!viewport || !scrollbar || !thumb) return;
      const trackSize = orientation === 'vertical' ? scrollbar.clientHeight : scrollbar.clientWidth;
      const thumbSize = orientation === 'vertical' ? thumb.offsetHeight : thumb.offsetWidth;
      if (trackSize <= thumbSize) return;
      const maxScroll =
        orientation === 'vertical'
          ? viewport.scrollHeight - viewport.clientHeight
          : viewport.scrollWidth - viewport.clientWidth;
      const startPosition = orientation === 'vertical' ? event.clientY : event.clientX;
      const startScroll = orientation === 'vertical' ? viewport.scrollTop : viewport.scrollLeft;
      const move = (moveEvent: PointerEvent) => {
        const delta =
          orientation === 'vertical'
            ? moveEvent.clientY - startPosition
            : moveEvent.clientX - startPosition;
        const next = startScroll + (delta / (trackSize - thumbSize)) * maxScroll;
        if (orientation === 'vertical') viewport.scrollTop = next;
        else viewport.scrollLeft = next;
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    };

    return (
      <div
        ref={mergedRef}
        {...getScrollAreaThumbProps(orientation)}
        style={
          orientation === 'vertical'
            ? { ...style, blockSize: size, insetBlockStart: offset }
            : { ...style, inlineSize: size, insetInlineStart: offset }
        }
        onPointerDown={handlePointerDown}
        {...props}
      />
    );
  },
);

ScrollAreaThumb.displayName = 'ScrollArea.Thumb';

export interface ScrollAreaCornerProps
  extends React.HTMLAttributes<HTMLDivElement>, DataAttributes {}

export const ScrollAreaCorner = React.forwardRef<HTMLDivElement, ScrollAreaCornerProps>(
  function ScrollAreaCorner(props, ref) {
    return <div ref={ref} {...getScrollAreaCornerProps()} {...props} />;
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
