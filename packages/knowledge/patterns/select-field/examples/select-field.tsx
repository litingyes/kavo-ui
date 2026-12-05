import { Button, Field, Form, Select } from '@kavo-ui/react';
import * as React from 'react';

const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'admin', label: 'Admin' },
];

export function SelectFieldExample(): React.ReactElement {
  const [requested, setRequested] = React.useState<string | null>(null);

  return (
    <Form
      aria-label="Access request"
      style={{ display: 'grid', gap: 'var(--kavo-space-4)', inlineSize: 'min(22rem, 80vw)' }}
      onFormSubmit={(values) => {
        setRequested(typeof values.role === 'string' ? values.role : null);
      }}
    >
      <Field.Root
        name="role"
        required
        validationMode="onChange"
        validate={(value) =>
          typeof value === 'string' && value.length > 0 ? undefined : 'Choose a role.'
        }
      >
        <Field.Label>Role</Field.Label>
        <Select.Root items={roles}>
          <Select.Trigger>
            <Select.Value placeholder="Choose a role" />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                {roles.map((role) => (
                  <Select.Item key={role.value} value={role.value}>
                    {role.label}
                    <Select.ItemIndicator value={role.value} />
                  </Select.Item>
                ))}
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
        <Field.Error />
      </Field.Root>
      <div>
        <Button type="submit">Request access</Button>
      </div>
      {requested ? <output>Requested role: {requested}</output> : null}
    </Form>
  );
}
