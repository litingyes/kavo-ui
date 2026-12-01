import { fireEvent, render, waitFor } from '@testing-library/react';
import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePresence } from './use-presence';

function Fixture({
  open,
  onExitComplete,
}: {
  open: boolean;
  onExitComplete: () => void;
}): React.ReactElement {
  const nodeRef = React.useRef<HTMLDivElement>(null);
  usePresence({ open, nodeRef, onExitComplete });

  return (
    <div ref={nodeRef} data-testid="presence">
      Content
    </div>
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('usePresence', () => {
  it('does nothing while open', () => {
    const onExitComplete = vi.fn();
    render(<Fixture open onExitComplete={onExitComplete} />);
    expect(onExitComplete).not.toHaveBeenCalled();
  });

  it('completes immediately when there is no animation', async () => {
    const onExitComplete = vi.fn();
    const { rerender } = render(<Fixture open onExitComplete={onExitComplete} />);

    rerender(<Fixture open={false} onExitComplete={onExitComplete} />);
    await waitFor(() => expect(onExitComplete).toHaveBeenCalledTimes(1));
  });

  it('waits for animationend when an animation duration is present', () => {
    const onExitComplete = vi.fn();
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      animationDuration: '200ms',
      transitionDuration: '0s',
    } as CSSStyleDeclaration);

    const { rerender, getByTestId } = render(<Fixture open onExitComplete={onExitComplete} />);
    rerender(<Fixture open={false} onExitComplete={onExitComplete} />);
    expect(onExitComplete).not.toHaveBeenCalled();

    fireEvent.animationEnd(getByTestId('presence'));
    expect(onExitComplete).toHaveBeenCalledTimes(1);
  });

  it('ignores animationend from child elements', () => {
    const onExitComplete = vi.fn();
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      animationDuration: '200ms',
      transitionDuration: '0s',
    } as CSSStyleDeclaration);

    const { rerender, getByTestId } = render(<Fixture open onExitComplete={onExitComplete} />);
    rerender(<Fixture open={false} onExitComplete={onExitComplete} />);

    const child = document.createElement('span');
    getByTestId('presence').appendChild(child);
    fireEvent.animationEnd(child);

    expect(onExitComplete).not.toHaveBeenCalled();
  });
});
