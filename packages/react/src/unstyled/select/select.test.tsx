import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Select } from './select';

function Fixture({ disabled = false }: { disabled?: boolean }): React.ReactElement {
  return (
    <Select.Root
      defaultValue="one"
      disabled={disabled}
      items={[
        { value: 'one', label: 'Free' },
        { value: 'two', label: 'Pro' },
        { value: 'three', label: 'Team' },
      ]}
    >
      <Select.Trigger aria-label="Plan">
        <Select.Value placeholder="Choose a plan" />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Item value="one">Free</Select.Item>
            <Select.Item value="two">Pro</Select.Item>
            <Select.Item value="three" disabled>
              Team
            </Select.Item>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

describe('Select', () => {
  it('select.trigger: exposes combobox/listbox relationships and the selected label', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(trigger).toHaveTextContent('Free'));

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeVisible();
    expect(screen.getByRole('option', { name: 'Free' })).toHaveAttribute('aria-selected', 'true');
  });

  it('select.item: selects an option and closes', async () => {
    const onValueChange = vi.fn<(value: string | null) => void>();
    render(
      <Select.Root defaultValue="one" onValueChange={onValueChange}>
        <Select.Trigger aria-label="Plan">
          <Select.Value placeholder="Choose" />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">Free</Select.Item>
              <Select.Item value="two">Pro</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>,
    );
    await userEvent.click(screen.getByRole('combobox', { name: 'Plan' }));
    await userEvent.click(screen.getByRole('option', { name: 'Pro' }));
    expect(onValueChange).toHaveBeenCalledWith('two');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(screen.getByRole('combobox')).toHaveTextContent('Pro');
  });

  it('select.keyboard: arrows move the active option and Enter selects', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Plan' }));
    const listbox = screen.getByRole('listbox');
    const selected = screen.getByRole('option', { name: 'Free' });
    await waitFor(() => expect(selected).toHaveFocus());

    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('option', { name: 'Pro' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('combobox')).toHaveTextContent('Pro');
    expect(listbox).not.toBeInTheDocument();
  });

  it('select.typeahead: printable keys move focus to a matching option', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('combobox', { name: 'Plan' }));
    await waitFor(() => expect(screen.getByRole('option', { name: 'Free' })).toHaveFocus());
    await userEvent.keyboard('p');
    expect(screen.getByRole('option', { name: 'Pro' })).toHaveFocus();
  });

  it('select.disabled: the trigger is disabled', () => {
    render(<Fixture disabled />);
    expect(screen.getByRole('combobox', { name: 'Plan' })).toBeDisabled();
  });
});
