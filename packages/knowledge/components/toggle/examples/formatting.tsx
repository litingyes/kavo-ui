import { Toggle, ToggleGroup } from '@kavo-ui/react';

export function FormattingExample(): React.ReactElement {
  return (
    <ToggleGroup aria-label="Text formatting" defaultValue="bold">
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  );
}
