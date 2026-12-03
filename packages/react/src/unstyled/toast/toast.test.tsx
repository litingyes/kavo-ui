import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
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

  it('toast.pause: pauses on hover and resumes with the remaining time', () => {
    vi.useFakeTimers();
    render(
      <Toast.Root duration={1000}>
        <Toast.Title>Saved</Toast.Title>
        <Toast.Close>Dismiss</Toast.Close>
      </Toast.Root>,
    );
    const toast = screen.getByRole('status');
    act(() => {
      vi.advanceTimersByTime(400);
    });
    fireEvent.pointerOver(toast);
    expect(toast).toHaveAttribute('data-paused');
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    fireEvent.pointerOut(toast, { relatedTarget: document.body });
    expect(toast).not.toHaveAttribute('data-paused');
    act(() => {
      vi.advanceTimersByTime(599);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('toast.pause: pauses while focus is inside the toast', () => {
    vi.useFakeTimers();
    render(
      <Toast.Root duration={1000}>
        <Toast.Title>Saved</Toast.Title>
        <Toast.Close>Dismiss</Toast.Close>
      </Toast.Root>,
    );
    const toast = screen.getByRole('status');
    const close = screen.getByRole('button', { name: 'Dismiss notification' });
    act(() => {
      close.focus();
    });
    expect(toast).toHaveAttribute('data-paused');
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      close.blur();
    });
    expect(toast).not.toHaveAttribute('data-paused');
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
