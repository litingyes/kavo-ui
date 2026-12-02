import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Progress } from './progress';

describe('UI Progress', () => {
  it('progress.styles: applies root, track and indicator classes', () => {
    render(
      <Progress.Root value={50}>
        <Progress.Track>
          <Progress.Indicator data-testid="indicator" />
        </Progress.Track>
      </Progress.Root>,
    );
    expect(screen.getByRole('progressbar')).toHaveClass('kavo-progress');
    expect(screen.getByRole('progressbar').firstElementChild).toHaveClass('kavo-progress-track');
    expect(screen.getByTestId('indicator')).toHaveClass('kavo-progress-indicator');
  });
});
