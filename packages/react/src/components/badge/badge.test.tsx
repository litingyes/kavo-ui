import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge';

describe('UI Badge', () => {
  it('badge.accessible-text: exposes its text as the accessible name', () => {
    render(<Badge variant="success">Operational</Badge>);
    expect(screen.getByText('Operational')).toBeVisible();
  });

  it('badge.dot: hides the decorative dot from assistive technology', () => {
    const { container } = render(
      <Badge dot variant="warning">
        Degraded
      </Badge>,
    );
    const dot = container.querySelector('[data-kavo-badge-dot]');
    expect(dot).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Degraded')).toBeVisible();
  });

  it('badge.variants: forwards variant and size as data attributes', () => {
    const { container, rerender } = render(
      <Badge variant="danger" size="sm">
        Outage
      </Badge>,
    );
    const root = container.firstElementChild;
    expect(root).toHaveClass('kavo-badge');
    expect(root).toHaveAttribute('data-variant', 'danger');
    expect(root).toHaveAttribute('data-size', 'sm');

    rerender(<Badge>Neutral</Badge>);
    expect(container.firstElementChild).toHaveAttribute('data-variant', 'neutral');
    expect(container.firstElementChild).toHaveAttribute('data-size', 'md');
  });
});
