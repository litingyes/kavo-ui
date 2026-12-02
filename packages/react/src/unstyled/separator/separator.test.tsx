import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './separator';

describe('Separator', () => {
  it('separator.horizontal: uses a native hr', () => {
    render(<Separator />);
    const separator = screen.getByRole('separator', { hidden: true });
    expect(separator.tagName).toBe('HR');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('separator.vertical: exposes aria-orientation', () => {
    render(<Separator orientation="vertical" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it('separator.decorative: is hidden from assistive technology', () => {
    render(<Separator decorative />);
    expect(screen.getByRole('none', { hidden: true })).toHaveAttribute('aria-hidden', 'true');
  });
});
