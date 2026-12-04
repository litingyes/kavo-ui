import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './skeleton';

describe('UI Skeleton', () => {
  it('skeleton.hidden: is hidden from assistive technology', () => {
    const { container } = render(<Skeleton />);
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });

  it('skeleton.variants: forwards the variant as a data attribute', () => {
    const { container, rerender } = render(<Skeleton variant="circle" />);
    const root = container.firstElementChild;
    expect(root).toHaveClass('kavo-skeleton');
    expect(root).toHaveAttribute('data-kavo-skeleton');
    expect(root).toHaveAttribute('data-variant', 'circle');

    rerender(<Skeleton variant="rect" height={120} width="50%" />);
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'rect');
    expect(container.firstElementChild).toHaveStyle({ blockSize: '120px', inlineSize: '50%' });

    rerender(<Skeleton />);
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'text');
  });
});
