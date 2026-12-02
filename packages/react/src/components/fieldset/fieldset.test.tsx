import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Fieldset } from './fieldset';

describe('UI Fieldset', () => {
  it('fieldset.styles: applies classes and state attributes', () => {
    render(
      <Fieldset.Root disabled>
        <Fieldset.Legend>Settings</Fieldset.Legend>
        <input aria-label="Email" />
      </Fieldset.Root>,
    );

    const group = screen.getByRole('group', { name: 'Settings' });
    expect(group).toHaveClass('kavo-fieldset');
    expect(group).toHaveAttribute('data-disabled');
    expect(screen.getByText('Settings')).toHaveClass('kavo-fieldset-legend');
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });
});
