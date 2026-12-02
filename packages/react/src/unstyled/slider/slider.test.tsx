import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Slider } from './slider';

function Fixture(props: {
  defaultValue?: number | number[];
  disabled?: boolean;
  onValueChange?: (value: number | number[]) => void;
}): React.ReactElement {
  return (
    <Slider.Root
      defaultValue={props.defaultValue ?? 40}
      disabled={props.disabled}
      onValueChange={props.onValueChange}
    >
      <Slider.Label>Volume</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb />
        </Slider.Track>
      </Slider.Control>
      <Slider.Value />
    </Slider.Root>
  );
}

describe('Slider', () => {
  it('slider.aria: exposes a named slider with value semantics', () => {
    render(<Fixture />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveAttribute('aria-valuemin', '0');
    expect(slider).toHaveAttribute('aria-valuemax', '100');
    expect(slider).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByText('40')).toBeInTheDocument();
  });

  it('slider.keyboard: arrows and Home/End update the value', async () => {
    const onValueChange = vi.fn<(value: number | number[]) => void>();
    render(<Fixture onValueChange={onValueChange} />);
    const slider = screen.getByRole('slider', { name: 'Volume' });

    slider.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '41');
    await userEvent.keyboard('{Home}');
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    await userEvent.keyboard('{End}');
    expect(slider).toHaveAttribute('aria-valuenow', '100');
    expect(onValueChange).toHaveBeenLastCalledWith(100);
  });

  it('slider.range: renders two thumbs and keeps values ordered', () => {
    render(
      <Slider.Root defaultValue={[20, 80]}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb index={0} />
            <Slider.Thumb index={1} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>,
    );
    const thumbs = screen.getAllByRole('slider');
    expect(thumbs).toHaveLength(2);
    expect(thumbs[0]).toHaveAttribute('aria-valuenow', '20');
    expect(thumbs[1]).toHaveAttribute('aria-valuenow', '80');
  });

  it('slider.disabled: removes the tab stop and ignores keys', async () => {
    render(<Fixture disabled />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveAttribute('aria-disabled', 'true');
    expect(slider).toHaveAttribute('tabindex', '-1');
    await userEvent.type(slider, '{ArrowRight}');
    expect(slider).toHaveAttribute('aria-valuenow', '40');
  });

  it('slider.controlled: follows the value prop', () => {
    const { rerender } = render(
      <Slider.Root value={30}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>,
    );
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '30');
    rerender(
      <Slider.Root value={70}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>,
    );
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '70');
  });
});
