import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Fieldset } from '../fieldset';
import { Radio, RadioGroup } from './radio-group';

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

function Option({
  id,
  label,
  value,
}: {
  id: string;
  label: string;
  value: string;
}): React.ReactElement {
  return (
    <label
      htmlFor={id}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--kavo-space-2)',
        color: 'var(--kavo-color-text-primary)',
        fontSize: 'var(--kavo-font-size-base)',
      }}
    >
      <Radio.Root id={id} value={value}>
        <Radio.Indicator />
      </Radio.Root>
      {label}
    </label>
  );
}

export const Default: Story = {
  render: () => (
    <Fieldset.Root aria-label="Plan">
      <Fieldset.Legend>Plan</Fieldset.Legend>
      <RadioGroup aria-label="Plan" defaultValue="free" style={{ gap: 'var(--kavo-space-2)' }}>
        <Option id="free" label="Free" value="free" />
        <Option id="pro" label="Pro" value="pro" />
        <Option id="team" label="Team" value="team" />
      </RadioGroup>
    </Fieldset.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup
      aria-label="Plan"
      defaultValue="pro"
      disabled
      style={{ gap: 'var(--kavo-space-2)' }}
    >
      <Option id="free-disabled" label="Free" value="free" />
      <Option id="pro-disabled" label="Pro" value="pro" />
    </RadioGroup>
  ),
};
