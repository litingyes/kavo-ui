import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { NumberField } from './number-field';

const meta = {
  title: 'Components/NumberField',
  component: NumberField.Root,
  tags: ['autodocs'],
  args: { defaultValue: 5, min: 0, max: 10 },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NumberField.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <NumberField.Root defaultValue={5} min={0} max={10}>
      <NumberField.ScrubArea>
        <NumberField.ScrubAreaCursor />
        Quantity
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement>−</NumberField.Decrement>
        <NumberField.Input aria-label="Quantity" />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  ),
};

export const Bounds: Story = {
  args: { defaultValue: 10 },
  render: () => (
    <NumberField.Root defaultValue={10} min={0} max={10}>
      <NumberField.Group>
        <NumberField.Decrement>−</NumberField.Decrement>
        <NumberField.Input aria-label="Quantity" />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  ),
};

export const Disabled: Story = {
  args: { defaultValue: 5, disabled: true },
  render: () => (
    <NumberField.Root defaultValue={5} min={0} max={10} disabled>
      <NumberField.Group>
        <NumberField.Decrement>−</NumberField.Decrement>
        <NumberField.Input aria-label="Quantity" />
        <NumberField.Increment>+</NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  ),
};
