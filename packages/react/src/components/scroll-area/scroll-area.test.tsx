import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ScrollArea } from './scroll-area';

describe('UI ScrollArea', () => {
  it('scroll-area.styles: applies root, viewport and content classes', () => {
    render(
      <ScrollArea.Root>
        <ScrollArea.Viewport data-testid="viewport">
          <ScrollArea.Content data-testid="content">Content</ScrollArea.Content>
        </ScrollArea.Viewport>
      </ScrollArea.Root>,
    );
    expect(screen.getByTestId('viewport')).toHaveClass('kavo-scroll-area-viewport');
    expect(screen.getByTestId('content')).toHaveClass('kavo-scroll-area-content');
    expect(screen.getByTestId('viewport').closest('[data-kavo-scroll-area]')).toHaveClass(
      'kavo-scroll-area',
    );
  });
});
