import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './button';

describe('UI Button', () => {
  it('button.variants: renders variant, size and base classes', () => {
    render(
      <Button variant="secondary" size="lg">
        Save
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('kavo-button');
    expect(button).toHaveAttribute('data-variant', 'secondary');
    expect(button).toHaveAttribute('data-size', 'lg');
  });

  it('button.loading-state: disables and marks loading buttons busy', () => {
    render(<Button loading>Save</Button>);

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('data-loading');
    expect(button.querySelector('.kavo-button-spinner')).not.toBeNull();
  });

  it('button.icons: renders start and end icons', () => {
    render(
      <Button startIcon={<svg data-testid="start-icon" />} endIcon={<svg data-testid="end-icon" />}>
        Save
      </Button>,
    );

    expect(screen.getByTestId('start-icon')).toBeInTheDocument();
    expect(screen.getByTestId('end-icon')).toBeInTheDocument();
  });

  it('button.class-name: merges consumer class names', () => {
    render(<Button className="custom">Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass('kavo-button', 'custom');
  });
});
