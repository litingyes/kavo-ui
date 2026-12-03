import { render, screen } from '@testing-library/react';
import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { Input } from './input';

describe('UI Input', () => {
  it('input.standalone: renders the base class, size hook and consumer class', () => {
    render(<Input aria-label="Email" size="lg" className="custom" />);

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveClass('kavo-input', 'custom');
    expect(input).toHaveAttribute('data-size', 'lg');
  });

  it('input.ref: forwards the ref to the native input', () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="Email" placeholder="alex@example.com" />);

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('placeholder', 'alex@example.com');
  });
});
