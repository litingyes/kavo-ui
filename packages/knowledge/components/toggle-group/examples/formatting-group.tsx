import { Toggle, ToggleGroup } from '@kavo-ui/react';

export function FormattingGroupExample(): React.ReactElement {
  return (
    <ToggleGroup aria-label="Text formatting" multiple defaultValue={['bold']}>
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  );
}
