import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Slider } from './slider';

describe('UI Slider', () => {
  it('slider.styles: applies root, track, indicator and thumb classes', () => {
    render(
      <Slider.Root defaultValue={50}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>,
    );
    expect(screen.getByRole('slider').parentElement).toHaveClass('kavo-slider-track');
    expect(screen.getByRole('slider')).toHaveClass('kavo-slider-thumb');
    expect(screen.getByRole('slider').closest('[data-kavo-slider]')).toHaveClass('kavo-slider');
  });
});
