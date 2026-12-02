import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Autocomplete } from './autocomplete';

const meta = {
  title: 'Components/Autocomplete',
  component: Autocomplete.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Autocomplete.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Autocomplete.Root>
      <Autocomplete.Label>Search a city</Autocomplete.Label>
      <Autocomplete.Input placeholder="Type to filter" />
      <Autocomplete.Portal>
        <Autocomplete.Positioner>
          <Autocomplete.Popup>
            <Autocomplete.List>
              <Autocomplete.Item value="berlin">Berlin</Autocomplete.Item>
              <Autocomplete.Item value="lisbon">Lisbon</Autocomplete.Item>
              <Autocomplete.Item value="tokyo">Tokyo</Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  ),
};

export const Open: Story = {
  render: () => (
    <Autocomplete.Root defaultOpen>
      <Autocomplete.Label>Search a city</Autocomplete.Label>
      <Autocomplete.Input />
      <Autocomplete.Portal>
        <Autocomplete.Positioner>
          <Autocomplete.Popup>
            <Autocomplete.List>
              <Autocomplete.Item value="berlin">Berlin</Autocomplete.Item>
              <Autocomplete.Item value="lisbon">Lisbon</Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  ),
};
