export type ScrollAreaOrientation = 'vertical' | 'horizontal';

export interface ScrollAreaRootPartProps {
  'data-kavo-scroll-area': '';
}

export function getScrollAreaRootProps(): ScrollAreaRootPartProps {
  return { 'data-kavo-scroll-area': '' };
}

export interface ScrollAreaViewportPartProps {
  tabIndex: number;
  'data-kavo-scroll-area-viewport': '';
}

export function getScrollAreaViewportProps(): ScrollAreaViewportPartProps {
  return {
    tabIndex: 0,
    'data-kavo-scroll-area-viewport': '',
  };
}

export interface ScrollAreaContentPartProps {
  'data-kavo-scroll-area-content': '';
}

export function getScrollAreaContentProps(): ScrollAreaContentPartProps {
  return { 'data-kavo-scroll-area-content': '' };
}

export interface ScrollAreaScrollbarPartProps {
  'aria-hidden': true;
  'data-kavo-scroll-area-scrollbar': '';
  'data-orientation': ScrollAreaOrientation;
}

export function getScrollAreaScrollbarProps(
  orientation: ScrollAreaOrientation,
): ScrollAreaScrollbarPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-scroll-area-scrollbar': '',
    'data-orientation': orientation,
  };
}

export interface ScrollAreaThumbPartProps {
  'aria-hidden': true;
  'data-kavo-scroll-area-thumb': '';
  'data-orientation': ScrollAreaOrientation;
}

export function getScrollAreaThumbProps(
  orientation: ScrollAreaOrientation,
): ScrollAreaThumbPartProps {
  return {
    'aria-hidden': true,
    'data-kavo-scroll-area-thumb': '',
    'data-orientation': orientation,
  };
}

export interface ScrollAreaCornerPartProps {
  'aria-hidden': true;
  'data-kavo-scroll-area-corner': '';
}

export function getScrollAreaCornerProps(): ScrollAreaCornerPartProps {
  return { 'aria-hidden': true, 'data-kavo-scroll-area-corner': '' };
}

export interface ScrollAreaMetrics {
  scrollTop: number;
  scrollLeft: number;
  scrollHeight: number;
  scrollWidth: number;
  clientHeight: number;
  clientWidth: number;
}

export function getScrollAreaThumbStyle(
  metrics: ScrollAreaMetrics,
  orientation: ScrollAreaOrientation,
): { size: string; offset: string } {
  if (orientation === 'vertical') {
    const ratio = metrics.scrollHeight === 0 ? 1 : metrics.clientHeight / metrics.scrollHeight;
    const maxOffset = Math.max(0, metrics.scrollHeight - metrics.clientHeight);
    const offsetRatio = maxOffset === 0 ? 0 : metrics.scrollTop / maxOffset;
    return {
      size: `${Math.min(100, Math.max(6, ratio * 100))}%`,
      offset: `${offsetRatio * (100 - Math.min(100, Math.max(6, ratio * 100)))}%`,
    };
  }
  const ratio = metrics.scrollWidth === 0 ? 1 : metrics.clientWidth / metrics.scrollWidth;
  const maxOffset = Math.max(0, metrics.scrollWidth - metrics.clientWidth);
  const offsetRatio = maxOffset === 0 ? 0 : metrics.scrollLeft / maxOffset;
  return {
    size: `${Math.min(100, Math.max(6, ratio * 100))}%`,
    offset: `${offsetRatio * (100 - Math.min(100, Math.max(6, ratio * 100)))}%`,
  };
}
