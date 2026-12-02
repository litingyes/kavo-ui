import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Meter } from './meter';

describe('Meter', () => {
  it('meter.aria: wires the label and aria values', () => {
    render(
      <Meter.Root value={60} low={25} high={75} optimum={60}>
        <Meter.Label>Storage used</Meter.Label>
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>,
    );

    const meter = screen.getByRole('meter', { name: 'Storage used' });
    expect(meter).toHaveAttribute('aria-valuenow', '60');
    expect(meter).toHaveAttribute('aria-valuemin', '0');
    expect(meter).toHaveAttribute('aria-valuemax', '100');
    expect(meter).toHaveAttribute('data-status', 'optimal');
  });

  it('meter.status: reflects poor ranges', () => {
    render(
      <Meter.Root value={10} low={25} high={75} optimum={90}>
        <Meter.Track>
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>,
    );
    expect(screen.getByRole('meter')).toHaveAttribute('data-status', 'poor');
    expect(screen.getByTestId('indicator')).toHaveAttribute('data-status', 'poor');
  });

  it('meter.indicator: exposes the computed percentage', () => {
    render(
      <Meter.Root value={30} min={0} max={60}>
        <Meter.Track>
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>,
    );
    expect(screen.getByTestId('indicator').style.getPropertyValue('--kavo-meter-value')).toBe(
      '50%',
    );
  });

  it('meter.value: renders or formats the value', () => {
    render(
      <Meter.Root value={4} max={8}>
        <Meter.Value format={(value) => `${value} of 8`} />
      </Meter.Root>,
    );
    expect(screen.getByText('4 of 8')).toBeInTheDocument();
  });
});
