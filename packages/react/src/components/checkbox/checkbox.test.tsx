import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Checkbox, CheckboxGroup } from './checkbox';

describe('UI Checkbox', () => {
  it('checkbox.styles: applies the root and indicator classes', () => {
    render(
      <div>
        <label htmlFor="terms">Terms</label>
        <Checkbox.Root id="terms" defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
      </div>,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Terms' });
    expect(checkbox.closest('[data-kavo-checkbox]')).toHaveClass('kavo-checkbox');
    expect(checkbox.closest('[data-kavo-checkbox]')).toHaveAttribute('data-state', 'checked');
    expect(document.querySelector('.kavo-checkbox-indicator')).not.toBeNull();
  });

  it('checkbox.accessible-name: forwards aria-label to the native input', () => {
    render(
      <Checkbox.Root aria-label="Select all members">
        <Checkbox.Indicator />
      </Checkbox.Root>,
    );

    expect(screen.getByRole('checkbox', { name: 'Select all members' })).toBeVisible();
  });

  it('checkbox-group.styles: applies the group class', () => {
    render(
      <CheckboxGroup aria-label="Permissions">
        <label htmlFor="read">Read</label>
        <Checkbox.Root id="read" value="read" />
      </CheckboxGroup>,
    );

    expect(screen.getByRole('group', { name: 'Permissions' })).toHaveClass('kavo-checkbox-group');
  });
});
