import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Toast } from './toast';
import { useToast } from './toast';

function Trigger({ duration }: { duration?: number }): React.ReactElement {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() => toast({ title: 'Saved', description: 'Changes saved', duration })}
    >
      Save
    </button>
  );
}

describe('Toast', () => {
  afterEach(() => vi.useRealTimers());

  it('toast.provider: renders an atomic status with title and description', async () => {
    render(
      <Toast.Provider>
        <Trigger />
        <Toast.Viewport />
      </Toast.Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    const toast = screen.getByRole('status');
    expect(toast).toHaveAttribute('aria-live', 'polite');
    expect(toast).toHaveAttribute('aria-atomic', 'true');
    expect(toast).toHaveTextContent('Saved');
    expect(toast).toHaveTextContent('Changes saved');
  });

  it('toast.close: dismisses the notification', async () => {
    render(
      <Toast.Provider>
        <Trigger />
        <Toast.Viewport />
      </Toast.Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
  });

  it('toast.duration: auto-dismisses after the duration', () => {
    vi.useFakeTimers();
    render(
      <Toast.Provider>
        <Trigger duration={1000} />
        <Toast.Viewport />
      </Toast.Provider>,
    );
    act(() => screen.getByRole('button', { name: 'Save' }).click());
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('toast.action: exposes a native action button', async () => {
    render(
      <Toast.Provider>
        <Trigger />
        <Toast.Viewport />
      </Toast.Provider>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    render(
      <Toast.Root>
        <Toast.Title>Undo available</Toast.Title>
        <Toast.Action>Undo</Toast.Action>
      </Toast.Root>,
    );
    expect(screen.getByRole('button', { name: 'Undo' })).toBeVisible();
  });
});
