import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Combobox } from './combobox';

const meta = {
  title: 'Components/Combobox',
  component: Combobox.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Combobox.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Combobox.Root>
      <Combobox.Label>Assignee</Combobox.Label>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--kavo-space-2)',
        }}
      >
        <Combobox.Input placeholder="Search people" />
        <Combobox.Trigger aria-label="Show suggestions">▾</Combobox.Trigger>
        <Combobox.Clear aria-label="Clear selection">Clear</Combobox.Clear>
      </div>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.List>
              <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
              <Combobox.Item value="grace">Grace Hopper</Combobox.Item>
              <Combobox.Item value="alan">Alan Turing</Combobox.Item>
            </Combobox.List>
            <Combobox.Empty>No matches</Combobox.Empty>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  ),
};

export const Groups: Story = {
  render: () => (
    <Combobox.Root>
      <Combobox.Label>Environment</Combobox.Label>
      <Combobox.Input placeholder="Search environments" />
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.List>
              <Combobox.Group>
                <Combobox.GroupLabel>Production</Combobox.GroupLabel>
                <Combobox.Item value="us">US East</Combobox.Item>
                <Combobox.Item value="eu">EU West</Combobox.Item>
              </Combobox.Group>
              <Combobox.Separator />
              <Combobox.Group>
                <Combobox.GroupLabel>Preview</Combobox.GroupLabel>
                <Combobox.Item value="preview">Preview</Combobox.Item>
              </Combobox.Group>
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Combobox.Root defaultOpen>
      <Combobox.Label>Assignee</Combobox.Label>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--kavo-space-2)',
        }}
      >
        <Combobox.Input />
        <Combobox.Trigger aria-label="Show suggestions">▾</Combobox.Trigger>
        <Combobox.Clear aria-label="Clear selection">Clear</Combobox.Clear>
      </div>
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.List>
              <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
              <Combobox.Item value="grace">Grace Hopper</Combobox.Item>
            </Combobox.List>
            <Combobox.Empty>No matches</Combobox.Empty>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  ),
};
