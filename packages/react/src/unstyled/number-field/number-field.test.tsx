import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../field';
import { NumberField } from './number-field';

function Fixture(props: {
  defaultValue?: number | null;
  min?: number;
  max?: number;
  disabled?: boolean;
  readOnly?: boolean;
  onValueChange?: (value: number | null) => void;
}): React.ReactElement {
  return (
    <NumberField.Root
      defaultValue={props.defaultValue ?? 5}
      min={props.min ?? 0}
      max={props.max ?? 10}
      disabled={props.disabled}
      readOnly={props.readOnly}
      onValueChange={props.onValueChange}
    >
      <NumberField.Group>
        <NumberField.Decrement>−</NumberField.Decrement>
        <NumberField.Input aria-label="Quantity" />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}

describe('NumberField', () => {
  it('number-field.input: exposes the spinbutton role and range', () => {
    render(<Fixture />);
    const input = screen.getByRole('spinbutton', { name: 'Quantity' });
    expect(input).toHaveAttribute('aria-valuenow', '5');
    expect(input).toHaveAttribute('aria-valuemin', '0');
    expect(input).toHaveAttribute('aria-valuemax', '10');
    expect(input).toHaveAttribute('inputmode', 'decimal');
  });

  it('number-field.buttons: increment and decrement within bounds', async () => {
    const onValueChange = vi.fn<(value: number | null) => void>();
    render(<Fixture onValueChange={onValueChange} />);
    const input = screen.getByRole('spinbutton', { name: 'Quantity' });

    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(input).toHaveAttribute('aria-valuenow', '6');
    await userEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    expect(input).toHaveAttribute('aria-valuenow', '5');
    expect(onValueChange).toHaveBeenLastCalledWith(5);
  });

  it('number-field.keyboard: arrows, PageUp and Home update the value', async () => {
    render(<Fixture />);
    const input = screen.getByRole('spinbutton', { name: 'Quantity' });
    input.focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(input).toHaveAttribute('aria-valuenow', '6');
    await userEvent.keyboard('{PageUp}');
    expect(input).toHaveAttribute('aria-valuenow', '10');
    await userEvent.keyboard('{Home}');
    expect(input).toHaveAttribute('aria-valuenow', '0');
  });

  it('number-field.bounds: buttons disable at the range edges', () => {
    render(<Fixture defaultValue={10} />);
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Decrease' })).not.toBeDisabled();
  });

  it('number-field.typing: commits a parsed value on blur', async () => {
    render(<Fixture />);
    const input = screen.getByRole('spinbutton', { name: 'Quantity' });
    await userEvent.clear(input);
    await userEvent.type(input, '8');
    await userEvent.tab();
    expect(input).toHaveAttribute('aria-valuenow', '8');
  });

  it('number-field.disabled: disables the input and buttons', () => {
    render(<Fixture disabled />);
    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
  });

  it('number-field.field: inherits the field name and describedby', () => {
    render(
      <Field.Root name="quantity">
        <Field.Label>Quantity</Field.Label>
        <Field.Description>Between 0 and 10</Field.Description>
        <NumberField.Root defaultValue={5}>
          <NumberField.Group>
            <NumberField.Input />
          </NumberField.Group>
        </NumberField.Root>
      </Field.Root>,
    );
    const input = screen.getByRole('spinbutton', { name: 'Quantity' });
    expect(input).toHaveAttribute('name', 'quantity');
    expect(input).toHaveAttribute('aria-describedby');
  });

  it('number-field.scrub-area: pointer movement changes the value', () => {
    render(
      <NumberField.Root defaultValue={5}>
        <NumberField.ScrubArea data-testid="scrub">
          <NumberField.ScrubAreaCursor />
        </NumberField.ScrubArea>
        <NumberField.Group>
          <NumberField.Input aria-label="Quantity" />
        </NumberField.Group>
      </NumberField.Root>,
    );
    const scrub = screen.getByTestId('scrub');
    fireEvent.pointerDown(scrub, { clientX: 100 });
    fireEvent.pointerMove(window, { clientX: 80 });
    fireEvent.pointerUp(window);
    expect(screen.getByRole('spinbutton')).toHaveAttribute('aria-valuenow', '10');
  });
});
