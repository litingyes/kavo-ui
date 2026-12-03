import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Toolbar } from './toolbar';

const meta = {
  title: 'Components/Toolbar',
  component: Toolbar.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toolbar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Toolbar.Root aria-label="Text formatting">
      <Toolbar.Group aria-label="History">
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Button>Redo</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Group aria-label="Formatting">
        <Toolbar.Button pressed>Bold</Toolbar.Button>
        <Toolbar.Button>Italic</Toolbar.Button>
        <Toolbar.Link href="#formatting">Docs</Toolbar.Link>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Input aria-label="Search" placeholder="Search" />
    </Toolbar.Root>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Toolbar.Root aria-label="Canvas tools" orientation="vertical">
      <Toolbar.Button>Select</Toolbar.Button>
      <Toolbar.Button pressed>Move</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button>Zoom</Toolbar.Button>
    </Toolbar.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Toolbar.Root aria-label="Disabled toolbar" disabled>
      <Toolbar.Button>Undo</Toolbar.Button>
      <Toolbar.Button>Redo</Toolbar.Button>
      <Toolbar.Input aria-label="Search" />
    </Toolbar.Root>
  ),
};
