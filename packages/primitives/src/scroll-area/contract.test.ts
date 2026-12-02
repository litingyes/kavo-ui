import { describe, expect, it } from 'vitest';
import {
  getScrollAreaScrollbarProps,
  getScrollAreaThumbProps,
  getScrollAreaThumbStyle,
  getScrollAreaViewportProps,
} from './contract';

describe('scroll-area contract', () => {
  it('scroll-area.viewport: is keyboard scrollable', () => {
    expect(getScrollAreaViewportProps()).toStrictEqual({
      tabIndex: 0,
      'data-kavo-scroll-area-viewport': '',
    });
  });

  it('scroll-area.scrollbar: is decorative and orientation-aware', () => {
    expect(getScrollAreaScrollbarProps('vertical')).toStrictEqual({
      'aria-hidden': true,
      'data-kavo-scroll-area-scrollbar': '',
      'data-orientation': 'vertical',
    });
    expect(getScrollAreaThumbProps('horizontal')['data-orientation']).toBe('horizontal');
  });

  it('scroll-area.thumb: reflects size and offset', () => {
    const metrics = {
      scrollTop: 50,
      scrollLeft: 0,
      scrollHeight: 200,
      scrollWidth: 100,
      clientHeight: 100,
      clientWidth: 100,
    };
    expect(getScrollAreaThumbStyle(metrics, 'vertical')).toStrictEqual({
      size: '50%',
      offset: '25%',
    });
    expect(getScrollAreaThumbStyle(metrics, 'horizontal').size).toBe('100%');
  });
});
