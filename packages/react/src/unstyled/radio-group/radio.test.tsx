import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Radio, RadioGroup } from './radio';
import { Field } from '../field';

function LabelledRadio({
  id,
  label,
  value,
}: {
  id: string;
  label: string;
  value: string;
}): React.ReactElement {
  return (
    <label htmlFor={id}>
      <Radio.Root id={id} value={value}>
        <Radio.Indicator />
      </Radio.Root>
      {label}
    </label>
  );
}

function GroupFixture({
  onValueChange,
  defaultValue,
}: {
  onValueChange?: (value: string) => void;
  defaultValue?: string;
}): React.ReactElement {
  return (
    <RadioGroup
      aria-label="Plan"
      name="plan"
      defaultValue={defaultValue}
      onValueChange={onValueChange}
    >
      <LabelledRadio id="free" label="Free" value="free" />
      <LabelledRadio id="pro" label="Pro" value="pro" />
    </RadioGroup>
  );
}

describe('RadioGroup', () => {
  it('radio.roles: renders a named radiogroup with native radios', () => {
    render(<GroupFixture />);
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toHaveAttribute('data-kavo-radio-group');
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });

  it('radio.selection: selects one value and calls onValueChange', async () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(<GroupFixture onValueChange={onValueChange} />);

    await userEvent.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Free' })).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith('pro');
  });

  it('radio.controlled: reflects defaultValue', () => {
    render(<GroupFixture defaultValue="pro" />);
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
  });

  it('radio.readonly: prevents changes', async () => {
    render(
      <RadioGroup aria-label="Plan" readOnly defaultValue="free">
        <LabelledRadio id="free" label="Free" value="free" />
        <LabelledRadio id="pro" label="Pro" value="pro" />
      </RadioGroup>,
    );

    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(pro).toHaveAttribute('aria-readonly', 'true');
    await userEvent.click(pro);
    expect(pro).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked();
  });

  it('radio.form: submits the selected value', async () => {
    const { container } = render(
      <form aria-label="Plan form">
        <GroupFixture defaultValue="free" />
      </form>,
    );
    const form = container.querySelector('form');
    expect(form).not.toBeNull();
    expect(new FormData(form!).getAll('plan')).toEqual(['free']);

    await userEvent.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(new FormData(form!).getAll('plan')).toEqual(['pro']);
  });

  it('radio.field: inherits name and invalid state from Field', () => {
    render(
      <Field.Root name="plan" required invalid>
        <RadioGroup aria-label="Plan">
          <LabelledRadio id="free" label="Free" value="free" />
          <LabelledRadio id="pro" label="Pro" value="pro" />
        </RadioGroup>
        <Field.Description>Choose a plan.</Field.Description>
        <Field.Error>Pick one.</Field.Error>
      </Field.Root>,
    );

    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toHaveAttribute('aria-required', 'true');
    expect(group).toHaveAttribute('aria-invalid', 'true');

    const radio = screen.getByRole('radio', { name: 'Free' });
    expect(radio).toHaveAttribute('name', 'plan');
    expect(radio).toHaveAttribute('aria-invalid', 'true');
  });
});
