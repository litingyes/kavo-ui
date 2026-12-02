import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './switch';
import { Field } from '../field';

function LabelledSwitch({
  id,
  label,
  ...props
}: { id: string; label: string } & React.ComponentProps<typeof Switch.Root>): React.ReactElement {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <Switch.Root id={id} {...props}>
        <Switch.Thumb />
      </Switch.Root>
    </div>
  );
}

describe('Switch', () => {
  it('switch.native-element: renders a native checkbox with role switch', () => {
    render(<LabelledSwitch id="wifi" label="Wi-Fi" />);
    const control = screen.getByRole('switch', { name: 'Wi-Fi' });

    expect(control.tagName).toBe('INPUT');
    expect(control).toHaveAttribute('type', 'checkbox');
    expect(control.closest('[data-kavo-switch]')).toHaveAttribute('data-state', 'unchecked');
  });

  it('switch.toggle: toggles on click and Space', async () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(<LabelledSwitch id="wifi" label="Wi-Fi" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole('switch', { name: 'Wi-Fi' });

    await userEvent.click(control);
    expect(control).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);

    control.focus();
    await userEvent.keyboard(' ');
    expect(control).not.toBeChecked();
  });

  it('switch.readonly: prevents changes', async () => {
    render(<LabelledSwitch id="locked" label="Locked" readOnly defaultChecked />);
    const control = screen.getByRole('switch', { name: 'Locked' });

    expect(control).toHaveAttribute('aria-readonly', 'true');
    await userEvent.click(control);
    expect(control).toBeChecked();
  });

  it('switch.field: inherits name, invalid and describedby', () => {
    render(
      <Field.Root name="wifi" invalid required>
        <Field.Label>Wi-Fi</Field.Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        <Field.Description>Enable wireless.</Field.Description>
        <Field.Error>Unavailable.</Field.Error>
      </Field.Root>,
    );

    const control = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(control).toHaveAttribute('name', 'wifi');
    expect(control).toBeRequired();
    expect(control).toHaveAttribute('aria-invalid', 'true');
    expect(control).toHaveAttribute('aria-describedby');
  });

  it('switch.form: submits checked value and uncheckedValue', async () => {
    const { container } = render(
      <form aria-label="Settings">
        <LabelledSwitch
          id="wifi"
          label="Wi-Fi"
          name="wifi"
          value="on"
          uncheckedValue="off"
          defaultChecked
        />
      </form>,
    );
    const form = container.querySelector('form');
    expect(form).not.toBeNull();
    expect(new FormData(form!).getAll('wifi')).toEqual(['on']);

    await userEvent.click(screen.getByRole('switch', { name: 'Wi-Fi' }));
    expect(new FormData(form!).getAll('wifi')).toEqual(['off']);
  });
});
