import { Fieldset, Radio, RadioGroup } from '@kavo-ui/react';

export function PlanExample(): React.ReactElement {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Plan</Fieldset.Legend>
      <RadioGroup aria-label="Plan" defaultValue="free">
        <label htmlFor="plan-free">
          <Radio.Root id="plan-free" value="free">
            <Radio.Indicator />
          </Radio.Root>
          Free
        </label>
        <label htmlFor="plan-pro">
          <Radio.Root id="plan-pro" value="pro">
            <Radio.Indicator />
          </Radio.Root>
          Pro
        </label>
      </RadioGroup>
    </Fieldset.Root>
  );
}
