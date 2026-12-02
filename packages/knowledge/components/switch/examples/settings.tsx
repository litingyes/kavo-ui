import { Field, Switch } from '@kavo-ui/react';

export function SettingsExample(): React.ReactElement {
  return (
    <Field.Root name="wifi">
      <Field.Label>Wi-Fi</Field.Label>
      <Switch.Root defaultChecked>
        <Switch.Thumb />
      </Switch.Root>
      <Field.Description>Connect automatically when the network is available.</Field.Description>
    </Field.Root>
  );
}
