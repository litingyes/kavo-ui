import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Slider } from './slider';

const meta = {
  title: 'Components/Slider',
  component: Slider.Root,
  tags: ['autodocs'],
  args: { defaultValue: 40 },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Slider.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

function SliderExample(props: {
  defaultValue: number | number[];
  vertical?: boolean;
}): React.ReactElement {
  return (
    <Slider.Root
      defaultValue={props.defaultValue}
      orientation={props.vertical ? 'vertical' : 'horizontal'}
      format={(value) => `${value}%`}
      style={{ width: props.vertical ? 'auto' : 'min(24rem, 80vw)' }}
    >
      <Slider.Label>Volume</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          {Array.isArray(props.defaultValue) ? (
            <>
              <Slider.Thumb index={0} />
              <Slider.Thumb index={1} />
            </>
          ) : (
            <Slider.Thumb />
          )}
        </Slider.Track>
      </Slider.Control>
      <Slider.Value />
    </Slider.Root>
  );
}

export const Default: Story = {
  render: () => <SliderExample defaultValue={40} />,
};

export const Range: Story = {
  args: { defaultValue: [20, 80] },
  render: () => <SliderExample defaultValue={[20, 80]} />,
};

export const Vertical: Story = {
  args: { defaultValue: 40 },
  render: () => <SliderExample vertical defaultValue={40} />,
};

export const Disabled: Story = {
  args: { defaultValue: 40, disabled: true },
  render: () => (
    <Slider.Root defaultValue={40} disabled style={{ width: 'min(24rem, 80vw)' }}>
      <Slider.Label>Volume</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  ),
};
