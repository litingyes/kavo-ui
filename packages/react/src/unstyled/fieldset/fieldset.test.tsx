import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Fieldset } from './fieldset';

describe('Fieldset', () => {
  it('fieldset.native-element: renders a native fieldset named by its legend', () => {
    render(
      <Fieldset.Root>
        <Fieldset.Legend>Notification settings</Fieldset.Legend>
        <input aria-label="Email" />
      </Fieldset.Root>,
    );

    const group = screen.getByRole('group', { name: 'Notification settings' });
    expect(group.tagName).toBe('FIELDSET');
    expect(group).toHaveAttribute('data-kavo-fieldset');
    expect(screen.getByText('Notification settings').tagName).toBe('LEGEND');
  });

  it('fieldset.disabled: disables descendants natively', () => {
    render(
      <Fieldset.Root disabled>
        <Fieldset.Legend>Settings</Fieldset.Legend>
        <input aria-label="Email" />
      </Fieldset.Root>,
    );

    expect(screen.getByRole('group')).toBeDisabled();
    expect(screen.getByLabelText('Email')).toBeDisabled();
    expect(screen.getByRole('group')).toHaveAttribute('data-disabled');
  });

  it('fieldset.invalid: exposes the invalid state', () => {
    render(
      <Fieldset.Root invalid>
        <Fieldset.Legend>Settings</Fieldset.Legend>
      </Fieldset.Root>,
    );

    expect(screen.getByRole('group')).toHaveAttribute('data-invalid');
  });

  it('fieldset.legend: forwards the legend marker', () => {
    render(
      <Fieldset.Root>
        <Fieldset.Legend>Settings</Fieldset.Legend>
      </Fieldset.Root>,
    );

    expect(screen.getByText('Settings')).toHaveAttribute('data-kavo-fieldset-legend');
  });
});
