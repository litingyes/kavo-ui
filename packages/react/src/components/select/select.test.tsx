import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Select } from './select';

describe('UI Select', () => {
  it('select.styles: applies trigger and popup classes', async () => {
    render(
      <Select.Root defaultValue="one" items={[{ value: 'one', label: 'Free' }]}>
        <Select.Trigger aria-label="Plan">
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner data-testid="positioner">
            <Select.Popup>
              <Select.Item value="one">Free</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>,
    );
    await userEvent.click(screen.getByRole('combobox', { name: 'Plan' }));
    expect(screen.getByRole('listbox')).toHaveClass('kavo-select-popup');
    expect(screen.getByRole('option', { name: 'Free' })).toHaveClass('kavo-select-item');
    expect(screen.getByTestId('positioner')).toHaveClass('kavo-select-positioner');
    expect(screen.getByRole('combobox', { name: 'Plan' })).toHaveClass('kavo-select-trigger');
  });
});
