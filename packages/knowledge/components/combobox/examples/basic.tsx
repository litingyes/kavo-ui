import { Combobox } from '@kavo-ui/react';

export function Assignee() {
  return (
    <Combobox.Root>
      <Combobox.Label>Assignee</Combobox.Label>
      <Combobox.Input />
      <Combobox.Portal>
        <Combobox.Positioner>
          <Combobox.Popup>
            <Combobox.List>
              <Combobox.Item value="ada">Ada Lovelace</Combobox.Item>
              <Combobox.Item value="grace">Grace Hopper</Combobox.Item>
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
