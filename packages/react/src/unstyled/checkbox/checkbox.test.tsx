import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox, CheckboxGroup } from './checkbox';
import { Field } from '../field';

function LabelledCheckbox({
  id,
  label,
  ...props
}: { id: string; label: string } & React.ComponentProps<typeof Checkbox.Root>): React.ReactElement {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <Checkbox.Root id={id} {...props}>
        <Checkbox.Indicator />
      </Checkbox.Root>
    </div>
  );
}

describe('Checkbox', () => {
  it('checkbox.toggle: toggles uncontrolled state', async () => {
    render(<LabelledCheckbox id="terms" label="Accept terms" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });

    expect(checkbox).not.toBeChecked();
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(checkbox.closest('[data-kavo-checkbox]')).toHaveAttribute('data-state', 'checked');
  });

  it('checkbox.indeterminate: exposes mixed state and the native property', () => {
    render(<LabelledCheckbox id="partial" label="Partial" indeterminate />);
    const checkbox = screen.getByRole('checkbox', { name: 'Partial' });

    expect(checkbox).toHaveProperty('indeterminate', true);
    expect(checkbox.closest('[data-kavo-checkbox]')).toHaveAttribute('data-state', 'indeterminate');
  });

  it('checkbox.readonly: prevents changes', async () => {
    render(<LabelledCheckbox id="locked" label="Locked" readOnly defaultChecked />);
    const checkbox = screen.getByRole('checkbox', { name: 'Locked' });

    expect(checkbox).toHaveAttribute('aria-readonly', 'true');
    await userEvent.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('checkbox.keyboard: Space toggles the native checkbox', async () => {
    render(<LabelledCheckbox id="keyboard" label="Keyboard" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Keyboard' });

    checkbox.focus();
    await userEvent.keyboard(' ');
    expect(checkbox).toBeChecked();
  });

  it('checkbox.controlled: follows the checked prop', async () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(
      <LabelledCheckbox
        id="controlled"
        label="Controlled"
        checked
        onCheckedChange={onCheckedChange}
      />,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Controlled' });

    await userEvent.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(false);
    expect(checkbox).toBeChecked();
  });

  it('checkbox.field: inherits the field name, label and invalid state', () => {
    render(
      <Field.Root name="terms" invalid required>
        <Field.Label>Accept terms</Field.Label>
        <Checkbox.Root>
          <Checkbox.Indicator />
        </Checkbox.Root>
        <Field.Description>Required to continue.</Field.Description>
        <Field.Error>You must accept.</Field.Error>
      </Field.Root>,
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toHaveAttribute('name', 'terms');
    expect(checkbox).toBeRequired();
    expect(checkbox).toHaveAttribute('aria-invalid', 'true');
    expect(checkbox).toHaveAttribute('aria-describedby');
    expect(screen.getByText('You must accept.')).toHaveAttribute('role', 'alert');
  });

  it('checkbox.form: submits checked value and uncheckedValue', async () => {
    const { container } = render(
      <form aria-label="Test form">
        <LabelledCheckbox
          id="newsletter"
          label="Newsletter"
          name="newsletter"
          value="yes"
          uncheckedValue="no"
          defaultChecked
        />
      </form>,
    );

    const form = container.querySelector('form');
    expect(form).not.toBeNull();
    expect(new FormData(form!).getAll('newsletter')).toEqual(['yes']);

    await userEvent.click(screen.getByRole('checkbox', { name: 'Newsletter' }));
    expect(new FormData(form!).getAll('newsletter')).toEqual(['no']);
  });
});

const EMPTY_VALUES: string[] = [];

function GroupFixture({
  onValueChange,
  defaultValue = EMPTY_VALUES,
}: {
  onValueChange?: (value: string[]) => void;
  defaultValue?: string[];
}): React.ReactElement {
  return (
    <CheckboxGroup
      aria-label="Permissions"
      allValues={['read', 'write']}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
    >
      <label htmlFor="read">
        <Checkbox.Root id="read" value="read">
          <Checkbox.Indicator />
        </Checkbox.Root>
        Read
      </label>
      <label htmlFor="write">
        <Checkbox.Root id="write" value="write">
          <Checkbox.Indicator />
        </Checkbox.Root>
        Write
      </label>
      <label htmlFor="all">
        <Checkbox.Root id="all" parent>
          <Checkbox.Indicator />
        </Checkbox.Root>
        All
      </label>
    </CheckboxGroup>
  );
}

describe('CheckboxGroup', () => {
  it('checkbox-group.selection: toggles values and calls onValueChange', async () => {
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(<GroupFixture onValueChange={onValueChange} />);

    const read = screen.getByRole('checkbox', { name: 'Read' });
    await userEvent.click(read);

    expect(read).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith(['read']);
  });

  it('checkbox-group.parent: selects and clears all values', async () => {
    render(<GroupFixture />);
    const read = screen.getByRole('checkbox', { name: 'Read' });
    const write = screen.getByRole('checkbox', { name: 'Write' });
    const all = screen.getByRole('checkbox', { name: 'All' });

    await userEvent.click(all);
    expect(read).toBeChecked();
    expect(write).toBeChecked();
    expect(all).toBeChecked();

    await userEvent.click(read);
    expect(read).not.toBeChecked();
    await waitFor(() => expect(all).toHaveProperty('indeterminate', true));
  });

  it('checkbox-group.disabled: disables every checkbox', () => {
    render(
      <CheckboxGroup aria-label="Permissions" disabled>
        <label htmlFor="read-disabled">Read</label>
        <Checkbox.Root id="read-disabled" value="read" />
      </CheckboxGroup>,
    );

    expect(screen.getByRole('checkbox', { name: 'Read' })).toBeDisabled();
  });

  it('checkbox-group.controlled: reflects the value prop', () => {
    render(<GroupFixture defaultValue={['write']} />);
    expect(screen.getByRole('checkbox', { name: 'Write' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Read' })).not.toBeChecked();
  });
});
