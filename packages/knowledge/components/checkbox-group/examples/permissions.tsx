import { Checkbox, CheckboxGroup } from '@kavo-ui/react';

export function PermissionsExample(): React.ReactElement {
  return (
    <CheckboxGroup aria-label="Permissions" allValues={['read', 'write']} defaultValue={['read']}>
      <label htmlFor="read">
        <Checkbox.Root id="read" value="read">
          <Checkbox.Indicator />
        </Checkbox.Root>
        Read
      </label>
      <label htmlFor="write">
        <Checkbox.Root id="write" value="write">
          <Checkbox.Indicator />
        </Checkbox.Root>
        Write
      </label>
      <label htmlFor="all">
        <Checkbox.Root id="all" parent>
          <Checkbox.Indicator />
        </Checkbox.Root>
        All
      </label>
    </CheckboxGroup>
  );
}
