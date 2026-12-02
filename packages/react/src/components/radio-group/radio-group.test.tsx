import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Radio, RadioGroup } from './radio-group';

describe('UI RadioGroup', () => {
  it('radio.styles: applies group and radio classes', () => {
    render(
      <RadioGroup aria-label="Plan" defaultValue="free">
        <div>
          <label htmlFor="free">Free</label>
          <Radio.Root id="free" value="free">
            <Radio.Indicator />
          </Radio.Root>
        </div>
        <div>
          <label htmlFor="pro">Pro</label>
          <Radio.Root id="pro" value="pro">
            <Radio.Indicator />
          </Radio.Root>
        </div>
      </RadioGroup>,
    );

    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toHaveClass('kavo-radio-group');
    expect(screen.getByRole('radio', { name: 'Free' }).closest('[data-kavo-radio]')).toHaveClass(
      'kavo-radio',
    );
    expect(document.querySelector('.kavo-radio-indicator')).not.toBeNull();
  });
});
