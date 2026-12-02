import { Slider } from '@kavo-ui/react';

export function Volume() {
  return (
    <Slider.Root defaultValue={40}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}
