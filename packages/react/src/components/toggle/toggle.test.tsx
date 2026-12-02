import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toggle, ToggleGroup } from './toggle';

describe('UI Toggle', () => {
  it('toggle.styles: applies the toggle class and state', () => {
    render(<Toggle defaultPressed>Bold</Toggle>);
    const toggle = screen.getByRole('button', { name: 'Bold' });

    expect(toggle).toHaveClass('kavo-toggle');
    expect(toggle).toHaveAttribute('data-state', 'pressed');
  });

  it('toggle-group.styles: applies the group class and orientation', () => {
    render(
      <ToggleGroup aria-label="Formatting" orientation="vertical">
        <Toggle value="bold">Bold</Toggle>
      </ToggleGroup>,
    );

    const group = screen.getByRole('group', { name: 'Formatting' });
    expect(group).toHaveClass('kavo-toggle-group');
    expect(group).toHaveAttribute('data-orientation', 'vertical');
  });
});
