import { NumberField } from '@kavo-ui/react';

export function Quantity() {
  return (
    <NumberField.Root defaultValue={5} min={0} max={10}>
      <NumberField.Group>
        <NumberField.Decrement>−</NumberField.Decrement>
        <NumberField.Input aria-label="Quantity" />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  );
}
