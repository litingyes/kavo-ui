import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollArea } from './scroll-area';

function Fixture(): React.ReactElement {
  return (
    <ScrollArea.Root style={{ height: 120, width: 240 }}>
      <ScrollArea.Viewport data-testid="viewport">
        <ScrollArea.Content>
          <div style={{ height: 600, width: 600 }}>Scrollable content</div>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="vertical" data-testid="vbar" />
      <ScrollArea.Scrollbar orientation="horizontal" data-testid="hbar" />
      <ScrollArea.Corner />
    </ScrollArea.Root>
  );
}

describe('ScrollArea', () => {
  it('scroll-area.viewport: is focusable and contains the content', () => {
    render(<Fixture />);
    const viewport = screen.getByTestId('viewport');
    expect(viewport).toHaveAttribute('tabindex', '0');
    expect(viewport).toContainElement(screen.getByText('Scrollable content'));
  });

  it('scroll-area.scrollbar: renders decorative bars when the viewport overflows', () => {
    render(<Fixture />);
    const viewport = screen.getByTestId('viewport');
    Object.defineProperty(viewport, 'scrollHeight', { configurable: true, value: 600 });
    Object.defineProperty(viewport, 'clientHeight', { configurable: true, value: 120 });
    Object.defineProperty(viewport, 'scrollWidth', { configurable: true, value: 600 });
    Object.defineProperty(viewport, 'clientWidth', { configurable: true, value: 240 });
    fireEvent.scroll(viewport);

    expect(screen.getByTestId('vbar')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('vbar')).toHaveAttribute('data-orientation', 'vertical');
    expect(screen.getByTestId('hbar')).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('scroll-area.corner: is decorative', () => {
    render(<Fixture />);
    expect(document.querySelector('[data-kavo-scroll-area-corner]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });
});
