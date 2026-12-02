import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Combobox } from './combobox';

function Fixture({ onValueChange }: { onValueChange?: (value: string | null) => void } = {}) {
  return (
    <Combobox.Root onValueChange={onValueChange}>
      <Combobox.Label>Assignee</Combobox.Label>
      <Combobox.Input />
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.List>
              <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
              <Combobox.Item value="grace">Grace Hopper</Combobox.Item>
              <Combobox.Item value="alan">Alan Turing</Combobox.Item>
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}

describe('Combobox', () => {
  it('combobox.input: exposes the combobox role and label', () => {
    render(<Fixture />);
    const input = screen.getByRole('combobox', { name: 'Assignee' });
    expect(input).toHaveAttribute('aria-autocomplete', 'list');
    expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  it('combobox.filter: typing filters options and opens the listbox', async () => {
    render(<Fixture />);
    const input = screen.getByRole('combobox', { name: 'Assignee' });
    await userEvent.type(input, 'gra');
    expect(screen.getByRole('listbox')).toBeVisible();
    expect(screen.getByRole('option', { name: 'Grace Hopper' })).toBeVisible();
    expect(screen.queryByRole('option', { name: 'Ada Lovelace' })).not.toBeInTheDocument();
  });

  it('combobox.keyboard: ArrowDown sets the active option and Enter selects it', async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(<Fixture onValueChange={onValueChange} />);
    const input = screen.getByRole('combobox', { name: 'Assignee' });
    await userEvent.type(input, 'a');
    await userEvent.keyboard('{ArrowDown}');
    const activeId = input.getAttribute('aria-activedescendant');
    expect(activeId).toBeTruthy();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(onValueChange).toHaveBeenCalled());
    expect(input).toHaveValue('Ada Lovelace');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('combobox.item: selecting an option updates the input', async () => {
    render(<Fixture />);
    const input = screen.getByRole('combobox', { name: 'Assignee' });
    await userEvent.type(input, 'grace');
    await userEvent.click(screen.getByRole('option', { name: 'Grace Hopper' }));
    expect(input).toHaveValue('Grace Hopper');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('combobox.clear: clears the value and input', async () => {
    render(
      <Combobox.Root defaultValue="ada">
        <Combobox.Label>Assignee</Combobox.Label>
        <Combobox.Input />
        <Combobox.Clear>Clear</Combobox.Clear>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Item value="ada">Ada</Combobox.Item>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByRole('combobox')).toHaveValue('');
  });
});
