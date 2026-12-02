import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './separator';

describe('UI Separator', () => {
  it('separator.styles: applies the horizontal class', () => {
    render(<Separator />);
    expect(screen.getByRole('separator', { hidden: true })).toHaveClass('kavo-separator');
  });
});
