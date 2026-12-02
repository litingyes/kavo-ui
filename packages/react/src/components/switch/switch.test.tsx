import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Switch } from './switch';

describe('UI Switch', () => {
  it('switch.styles: applies the root and thumb classes', () => {
    render(
      <div>
        <label htmlFor="wifi">Wi-Fi</label>
        <Switch.Root id="wifi" defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </div>,
    );

    const control = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(control.closest('[data-kavo-switch]')).toHaveClass('kavo-switch');
    expect(control.closest('[data-kavo-switch]')).toHaveAttribute('data-state', 'checked');
    expect(document.querySelector('.kavo-switch-thumb')).not.toBeNull();
  });
});
