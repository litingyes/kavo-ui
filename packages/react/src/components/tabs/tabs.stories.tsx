import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Tabs } from './tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs.Root,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Tabs.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function Panel({ children }: { children: React.ReactNode }): React.ReactElement {
  return (
    <div
      style={{
        maxWidth: '26rem',
        padding: 'var(--kavo-space-2) 0',
        color: 'var(--kavo-color-text-secondary)',
        fontSize: 'var(--kavo-font-size-base)',
        lineHeight: 'var(--kavo-font-line-height-normal)',
      }}
    >
      {children}
    </div>
  );
}

export const Underline: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview" style={{ width: 'min(28rem, 80vw)' }}>
      <Tabs.List aria-label="Account sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>Account overview and recent activity.</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Workspace settings and preferences.</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Plan, invoices and payment methods.</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

export const Pill: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview" style={{ width: 'min(28rem, 80vw)' }}>
      <Tabs.List aria-label="Account sections" variant="pill">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>Account overview and recent activity.</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Workspace settings and preferences.</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Plan, invoices and payment methods.</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs.Root
      defaultValue="overview"
      orientation="vertical"
      style={{ display: 'flex', flexDirection: 'row', gap: 'var(--kavo-space-6)' }}
    >
      <Tabs.List aria-label="Account sections" style={{ width: '10rem' }}>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>Account overview and recent activity.</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Workspace settings and preferences.</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Plan, invoices and payment methods.</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

export const ManualActivation: Story = {
  render: () => (
    <Tabs.Root
      defaultValue="overview"
      activationMode="manual"
      style={{ width: 'min(28rem, 80vw)' }}
    >
      <Tabs.List aria-label="Account sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>Arrow keys move focus; press Enter or Space to activate.</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Workspace settings and preferences.</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Plan, invoices and payment methods.</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview" style={{ width: 'min(28rem, 80vw)' }}>
      <Tabs.List aria-label="Account sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings" disabled>
          Settings
        </Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>The disabled tab is skipped by keyboard navigation.</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Settings</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Billing</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};

function ControlledTabsExample(): React.ReactElement {
  const [value, setValue] = React.useState('overview');
  return (
    <Tabs.Root value={value} onValueChange={setValue} style={{ width: 'min(28rem, 80vw)' }}>
      <Tabs.List aria-label="Account sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>Selected: {value}</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>Selected: {value}</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>Selected: {value}</Panel>
      </Tabs.Content>
    </Tabs.Root>
  );
}

export const Controlled: Story = {
  render: () => <ControlledTabsExample />,
};

export const Rtl: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview" dir="rtl" style={{ width: 'min(28rem, 80vw)' }}>
      <Tabs.List aria-label="Account sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">
        <Panel>محتوى النظرة العامة</Panel>
      </Tabs.Content>
      <Tabs.Content value="settings">
        <Panel>الإعدادات</Panel>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <Panel>الفواتير</Panel>
      </Tabs.Content>
    </Tabs.Root>
  ),
};
