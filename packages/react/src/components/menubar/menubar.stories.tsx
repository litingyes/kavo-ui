import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Menubar } from './menubar';

const meta = {
  title: 'Components/Menubar',
  component: Menubar.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Menubar.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Submenu: Story = {
  render: () => (
    <Menubar.Root aria-label="Main menu">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.SubmenuRoot>
                <Menubar.SubmenuTrigger>Share</Menubar.SubmenuTrigger>
                <Menubar.Portal>
                  <Menubar.Positioner>
                    <Menubar.Popup>
                      <Menubar.Item>Copy link</Menubar.Item>
                      <Menubar.Item>Email</Menubar.Item>
                    </Menubar.Popup>
                  </Menubar.Positioner>
                </Menubar.Portal>
              </Menubar.SubmenuRoot>
              <Menubar.Item>Open</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>Undo</Menubar.Item>
              <Menubar.Item>Redo</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  ),
};

export const SubmenuOpen: Story = {
  render: () => (
    <Menubar.Root aria-label="Main menu">
      <Menubar.Menu defaultOpen>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.SubmenuRoot defaultOpen>
                <Menubar.SubmenuTrigger>Share</Menubar.SubmenuTrigger>
                <Menubar.Portal>
                  <Menubar.Positioner>
                    <Menubar.Popup>
                      <Menubar.Item>Copy link</Menubar.Item>
                      <Menubar.Item>Email</Menubar.Item>
                    </Menubar.Popup>
                  </Menubar.Positioner>
                </Menubar.Portal>
              </Menubar.SubmenuRoot>
              <Menubar.Item>Open</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  ),
};

export const Default: Story = {
  render: () => (
    <Menubar.Root aria-label="Main menu">
      <Menubar.Menu>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>New</Menubar.Item>
              <Menubar.Item>Open</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
      <Menubar.Menu>
        <Menubar.Trigger>Edit</Menubar.Trigger>
        <Menubar.Portal>
          <Menubar.Positioner>
            <Menubar.Popup>
              <Menubar.Item>Undo</Menubar.Item>
              <Menubar.Item>Redo</Menubar.Item>
            </Menubar.Popup>
          </Menubar.Positioner>
        </Menubar.Portal>
      </Menubar.Menu>
    </Menubar.Root>
  ),
};
