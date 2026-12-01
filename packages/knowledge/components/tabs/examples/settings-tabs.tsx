import { Button, Tabs } from '@kavo-ui/react';

export function SettingsTabs(): React.ReactElement {
  return (
    <Tabs.Root defaultValue="profile">
      <Tabs.List aria-label="Settings sections">
        <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
        <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
        <Tabs.Trigger value="billing">Billing</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="profile">
        <p style={{ margin: 0 }}>Profile settings.</p>
      </Tabs.Content>
      <Tabs.Content value="notifications">
        <p style={{ margin: 0 }}>Notification preferences.</p>
      </Tabs.Content>
      <Tabs.Content value="billing">
        <p style={{ margin: 0 }}>Plan and invoices.</p>
        <Button variant="secondary" size="sm">
          Manage billing
        </Button>
      </Tabs.Content>
    </Tabs.Root>
  );
}
