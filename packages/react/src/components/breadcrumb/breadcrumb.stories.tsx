import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Breadcrumb } from './breadcrumb';

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Breadcrumb.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Breadcrumb.Root>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
          <Breadcrumb.Separator />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link>
          <Breadcrumb.Separator />
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Project Atlas</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const CurrentOnly: Story = {
  render: () => (
    <Breadcrumb.Root label="Current location">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Project Atlas</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const LongLabels: Story = {
  render: () => (
    <div style={{ inlineSize: '20rem' }}>
      <Breadcrumb.Root>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
            <Breadcrumb.Separator />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/projects">Projects with a very long name</Breadcrumb.Link>
            <Breadcrumb.Separator />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Page>Project Atlas migration notes</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
    </div>
  ),
};

export const CustomSeparator: Story = {
  render: () => (
    <Breadcrumb.Root>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
          <Breadcrumb.Separator>{'\u203A'}</Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="/settings">Settings</Breadcrumb.Link>
          <Breadcrumb.Separator>{'\u203A'}</Breadcrumb.Separator>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Billing</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  ),
};

export const Rtl: Story = {
  render: () => (
    <div dir="rtl">
      <Breadcrumb.Root>
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
            <Breadcrumb.Separator />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="/projects">Projects</Breadcrumb.Link>
            <Breadcrumb.Separator />
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Page>Project Atlas</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
    </div>
  ),
};
