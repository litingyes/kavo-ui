import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Toggle, ToggleGroup } from './toggle';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Toggle>Bold</Toggle>,
};

export const Pressed: Story = {
  render: () => <Toggle defaultPressed>Bold</Toggle>,
};

export const Group: Story = {
  render: () => (
    <ToggleGroup aria-label="Text formatting" defaultValue="bold">
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  ),
};

export const Multiple: Story = {
  render: () => (
    <ToggleGroup aria-label="Text formatting" multiple defaultValue={['bold', 'italic']}>
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <ToggleGroup aria-label="Text formatting" disabled>
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
    </ToggleGroup>
  ),
};
