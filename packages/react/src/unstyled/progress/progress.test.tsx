import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Progress } from './progress';

describe('Progress', () => {
  it('progress.aria: wires the label and aria values', () => {
    render(
      <Progress.Root value={40}>
        <Progress.Label>Upload</Progress.Label>
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>,
    );

    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('data-state', 'progressing');
  });

  it('progress.indicator: exposes the computed percentage', () => {
    render(
      <Progress.Root value={25} min={0} max={50}>
        <Progress.Track>
          <Progress.Indicator data-testid="indicator" />
        </Progress.Track>
      </Progress.Root>,
    );
    expect(screen.getByTestId('indicator').style.getPropertyValue('--kavo-progress-value')).toBe(
      '50%',
    );
  });

  it('progress.indeterminate: omits aria-valuenow and animates the state', () => {
    render(
      <Progress.Root value={null}>
        <Progress.Track>
          <Progress.Indicator data-testid="indicator" />
        </Progress.Track>
      </Progress.Root>,
    );
    const bar = screen.getByRole('progressbar');
    expect(bar).not.toHaveAttribute('aria-valuenow');
    expect(bar).toHaveAttribute('data-state', 'indeterminate');
    expect(screen.getByTestId('indicator')).toHaveAttribute('data-state', 'indeterminate');
  });

  it('progress.value: renders or formats the value', () => {
    render(
      <Progress.Root value={3} max={5}>
        <Progress.Value format={(value) => `${value} of 5`} />
      </Progress.Root>,
    );
    expect(screen.getByText('3 of 5')).toBeInTheDocument();
  });
});
