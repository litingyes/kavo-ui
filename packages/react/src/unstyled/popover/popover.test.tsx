import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Popover } from './popover';

function Fixture(): React.ReactElement {
  return (
    <Popover.Root>
      <Popover.Trigger>Filters</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner data-testid="positioner">
          <Popover.Popup>
            <Popover.Arrow />
            <Popover.Title>Filter results</Popover.Title>
            <Popover.Description>Choose a status.</Popover.Description>
            <Popover.Close>Close</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

describe('Popover', () => {
  it('popover.trigger: exposes expanded and controls', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Filters' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-controls');
    expect(screen.getByRole('dialog', { name: 'Filter results' })).toBeVisible();
  });

  it('popover.popup: is named and described by its parts', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    const popup = screen.getByRole('dialog');
    await waitFor(() => {
      expect(popup).toHaveAccessibleName('Filter results');
      expect(popup).toHaveAccessibleDescription('Choose a status.');
    });
    expect(popup).toHaveAttribute('tabindex', '-1');
  });

  it('popover.positioner: exposes side and align data', async () => {
    render(<Fixture />);
    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    const positioner = screen.getByTestId('positioner');
    expect(positioner).toHaveAttribute('data-kavo-popover-positioner');
    expect(positioner).toHaveAttribute('data-side');
    expect(positioner).toHaveAttribute('data-align');
  });

  it('popover.dismiss: Escape, outside press and Close close it', async () => {
    render(<Fixture />);
    const trigger = screen.getByRole('button', { name: 'Filters' });
    await userEvent.click(trigger);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(trigger).toHaveFocus();

    await userEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('popover.controlled: follows the open prop', () => {
    const onOpenChange = vi.fn<(open: boolean) => void>();
    const { rerender } = render(
      <Popover.Root open={false} onOpenChange={onOpenChange}>
        <Popover.Trigger>Filters</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup aria-label="Filters">Content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    rerender(
      <Popover.Root open onOpenChange={onOpenChange}>
        <Popover.Trigger>Filters</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup aria-label="Filters">Content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>,
    );
    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeVisible();
  });
});
