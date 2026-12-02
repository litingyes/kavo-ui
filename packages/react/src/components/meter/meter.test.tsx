import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Meter } from './meter';

describe('UI Meter', () => {
  it('meter.styles: applies root, track and indicator classes', () => {
    render(
      <Meter.Root value={50}>
        <Meter.Track>
          <Meter.Indicator data-testid="indicator" />
        </Meter.Track>
      </Meter.Root>,
    );
    expect(screen.getByRole('meter')).toHaveClass('kavo-meter');
    expect(screen.getByRole('meter').firstElementChild).toHaveClass('kavo-meter-track');
    expect(screen.getByTestId('indicator')).toHaveClass('kavo-meter-indicator');
  });
});
