import { Autocomplete } from '@kavo-ui/react';

export function City() {
  return (
    <Autocomplete.Root>
      <Autocomplete.Label>City</Autocomplete.Label>
      <Autocomplete.Input />
      <Autocomplete.Portal>
        <Autocomplete.Positioner>
          <Autocomplete.Popup>
            <Autocomplete.List>
              <Autocomplete.Item value="berlin">Berlin</Autocomplete.Item>
              <Autocomplete.Item value="lisbon">Lisbon</Autocomplete.Item>
            </Autocomplete.List>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
