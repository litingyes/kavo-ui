import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useRovingFocus } from './use-roving-focus';

interface FixtureProps {
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  onMove?: (value: string, element: HTMLElement) => void;
}

function Fixture({
  orientation = 'horizontal',
  dir = 'ltr',
  loop = true,
  onMove,
}: FixtureProps): React.ReactElement {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { onKeyDown } = useRovingFocus({ containerRef, orientation, dir, loop, onMove });

  return (
    <div ref={containerRef} onKeyDown={onKeyDown}>
      <button type="button" data-kavo-collection-item data-value="a">
        A
      </button>
      <button type="button" data-kavo-collection-item data-value="b" data-disabled>
        B
      </button>
      <button type="button" data-kavo-collection-item data-value="c">
        C
      </button>
    </div>
  );
}

function focusA(): void {
  screen.getByRole('button', { name: 'A' }).focus();
}

describe('useRovingFocus', () => {
  it('moves horizontally and skips disabled items', async () => {
    const user = userEvent.setup();
    const onMove = vi.fn<(value: string, element: HTMLElement) => void>();
    render(<Fixture onMove={onMove} />);
    focusA();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'C' })).toHaveFocus();
    expect(onMove).toHaveBeenCalledWith('c', screen.getByRole('button', { name: 'C' }));
  });

  it('wraps by default', async () => {
    const user = userEvent.setup();
    render(<Fixture />);

    screen.getByRole('button', { name: 'C' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'A' })).toHaveFocus();
  });

  it('clamps when loop is false', async () => {
    const user = userEvent.setup();
    render(<Fixture loop={false} />);

    screen.getByRole('button', { name: 'C' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'C' })).toHaveFocus();
  });

  it('supports Home and End', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    focusA();

    await user.keyboard('{End}');
    expect(screen.getByRole('button', { name: 'C' })).toHaveFocus();

    await user.keyboard('{Home}');
    expect(screen.getByRole('button', { name: 'A' })).toHaveFocus();
  });

  it('supports vertical orientation', async () => {
    const user = userEvent.setup();
    render(<Fixture orientation="vertical" />);
    focusA();

    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('button', { name: 'C' })).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('button', { name: 'A' })).toHaveFocus();
  });

  it('reverses horizontal arrows in RTL', async () => {
    const user = userEvent.setup();
    render(<Fixture dir="rtl" />);
    focusA();

    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: 'C' })).toHaveFocus();

    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('button', { name: 'A' })).toHaveFocus();
  });
});
