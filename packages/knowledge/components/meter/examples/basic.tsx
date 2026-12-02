import { Meter } from '@kavo-ui/react';

export function Storage() {
  return (
    <Meter.Root value={60} low={25} high={75} optimum={60}>
      <Meter.Label>Storage used</Meter.Label>
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>
  );
}
