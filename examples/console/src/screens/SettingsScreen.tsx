import { Button, Field, Form, Input, Switch, Tabs, useToast } from '@kavo-ui/react';
import { useState } from 'react';
import type { ReactElement } from 'react';

export function SettingsScreen(): ReactElement {
  const { toast } = useToast();
  const [emailNotifications, setEmailNotifications] = useState(true);

  return (
    <section className="screen" aria-labelledby="settings-heading">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 id="settings-heading">Settings</h2>
            <p>Manage your profile and notification preferences.</p>
          </div>
        </div>
        <div className="card-content">
          <Tabs.Root defaultValue="profile">
            <Tabs.List aria-label="Settings sections">
              <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
              <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="profile">
              <Form
                aria-label="Profile settings"
                onFormSubmit={() => {
                  toast({ title: 'Settings saved' });
                }}
              >
                <div className="form-grid">
                  <Field.Root name="name">
                    <Field.Label>Name</Field.Label>
                    <Input defaultValue="Ada Lovelace" autoComplete="name" />
                  </Field.Root>
                  <Field.Root name="email">
                    <Field.Label>Email</Field.Label>
                    <Input type="email" defaultValue="ada@example.com" autoComplete="email" />
                  </Field.Root>
                </div>
                <Button type="submit">Save settings</Button>
              </Form>
            </Tabs.Content>

            <Tabs.Content value="notifications">
              <Field.Root name="emailNotifications">
                <Field.Label>Email notifications</Field.Label>
                <Switch.Root
                  checked={emailNotifications}
                  onCheckedChange={(checked) => {
                    setEmailNotifications(checked);
                    toast({ title: checked ? 'Notifications on' : 'Notifications off' });
                  }}
                >
                  <Switch.Thumb />
                </Switch.Root>
                <Field.Description>
                  Product updates and weekly workspace activity.
                </Field.Description>
              </Field.Root>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </section>
  );
}
