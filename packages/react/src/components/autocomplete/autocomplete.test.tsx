import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Autocomplete } from './autocomplete';

describe('UI Autocomplete', () => {
  it('autocomplete.alias: shares the combobox contract and filtering', async () => {
    render(
      <Autocomplete.Root>
        <Autocomplete.Label>Fruit</Autocomplete.Label>
        <Autocomplete.Input />
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.List>
                <Autocomplete.Item value="apple">Apple</Autocomplete.Item>
                <Autocomplete.Item value="banana">Banana</Autocomplete.Item>
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>,
    );
    const input = screen.getByRole('combobox', { name: 'Fruit' });
    await userEvent.type(input, 'ban');
    expect(screen.getByRole('option', { name: 'Banana' })).toBeVisible();
    expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument();
  });
});
