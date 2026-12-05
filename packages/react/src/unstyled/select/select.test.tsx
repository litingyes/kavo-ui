import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Dialog } from '../dialog';
import { Field } from '../field';
import { FormRoot } from '../form';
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

const items = [
  { value: 'one', label: 'Free' },
  { value: 'two', label: 'Pro' },
];

function ValueFixture(): React.ReactElement {
  return (
    <Field.Root name="role">
      <Field.Label>Role</Field.Label>
      <Select.Root defaultValue="one" items={items}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">Free</Select.Item>
              <Select.Item value="two">Pro</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>
  );
}

function FieldFixture(): React.ReactElement {
  return (
    <Field.Root name="role" required validationMode="onBlur" validate={() => 'Role is required.'}>
      <Field.Label>Role</Field.Label>
      <Select.Root defaultValue="one" items={items}>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.Item value="one">Free</Select.Item>
              <Select.Item value="two">Pro</Select.Item>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <Field.Description>Used for access.</Field.Description>
      <Field.Error />
    </Field.Root>
  );
}

describe('Select composition', () => {
  it('select.layer: opens above a modal dialog and dismisses without closing the dialog', async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Content>
            <Dialog.Title>Filter members</Dialog.Title>
            <Fixture />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    );

    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    await userEvent.click(trigger);
    expect(screen.getByRole('listbox')).toBeVisible();

    await userEvent.click(screen.getByRole('option', { name: 'Pro' }));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());

    await userEvent.click(trigger);
    expect(screen.getByRole('listbox')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('select.focus-return: keyboard selection returns focus to the trigger', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('combobox', { name: 'Plan' });

    await userEvent.click(trigger);
    await waitFor(() => expect(screen.getByRole('option', { name: 'Free' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');

    await waitFor(() => expect(trigger).toHaveFocus());
    expect(trigger).toHaveTextContent('Pro');
  });

  it('select.field: adopts the field label, required state and described-by ids', async () => {
    render(<FieldFixture />);

    const trigger = screen.getByRole('combobox', { name: 'Role' });
    const description = screen.getByText('Used for access.');

    expect(trigger).toBeRequired();
    await waitFor(() => {
      expect(trigger.getAttribute('aria-describedby')).toContain(description.id);
    });

    // Opening the portaled listbox must not count as leaving the field.
    await userEvent.click(trigger);
    expect(screen.getByRole('listbox')).toBeVisible();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(trigger.closest('[data-kavo-field]')).not.toHaveAttribute('data-touched');
  });

  it('select.form-value: submits the selected value with the form', async () => {
    const onFormSubmit = vi.fn<(values: Record<string, unknown>) => void>();

    render(
      <FormRoot aria-label="Invite" onFormSubmit={onFormSubmit}>
        <ValueFixture />
        <button type="submit">Send</button>
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(onFormSubmit).toHaveBeenCalled());
    expect(onFormSubmit.mock.calls[0]?.[0]).toMatchObject({ role: 'one' });
  });

  it('select.form-value: value changes clear server errors', async () => {
    const onClearErrors = vi.fn<(name?: string) => void>();

    render(
      <FormRoot aria-label="Invite" errors={{ role: 'Pick a role.' }} onClearErrors={onClearErrors}>
        <ValueFixture />
      </FormRoot>,
    );

    await userEvent.click(screen.getByRole('combobox', { name: 'Role' }));
    await userEvent.click(screen.getByRole('option', { name: 'Pro' }));

    await waitFor(() => expect(onClearErrors).toHaveBeenCalledWith('role'));
  });
});
