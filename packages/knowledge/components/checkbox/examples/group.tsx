import { Checkbox, CheckboxGroup, Fieldset } from '@kavo-ui/react';

export function PermissionsExample(): React.ReactElement {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Permissions</Fieldset.Legend>
      <CheckboxGroup aria-label="Permissions" allValues={['read', 'write', 'admin']}>
        <label htmlFor="permission-read">
          <Checkbox.Root id="permission-read" value="read">
            <Checkbox.Indicator />
          </Checkbox.Root>
          Read
        </label>
        <label htmlFor="permission-write">
          <Checkbox.Root id="permission-write" value="write">
            <Checkbox.Indicator />
          </Checkbox.Root>
          Write
        </label>
        <label htmlFor="permission-admin">
          <Checkbox.Root id="permission-admin" value="admin">
            <Checkbox.Indicator />
          </Checkbox.Root>
          Admin
        </label>
        <label htmlFor="permission-all">
          <Checkbox.Root id="permission-all" parent>
            <Checkbox.Indicator />
          </Checkbox.Root>
          All permissions
        </label>
      </CheckboxGroup>
    </Fieldset.Root>
  );
}
