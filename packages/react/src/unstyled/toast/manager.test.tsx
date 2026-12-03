import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Toast, useToast } from './toast';

function ManagerDemo(): React.ReactElement {
  const { toast, update } = useToast();
  return (
    <>
      <button
        type="button"
        onClick={() => toast({ id: 'save', title: 'Saved', description: 'First', duration: 0 })}
      >
        Add
      </button>
      <button
        type="button"
        onClick={() =>
          toast({ id: 'save', title: 'Saved again', description: 'Second', duration: 0 })
        }
      >
        Dedupe
      </button>
      <button
        type="button"
        onClick={() => update('save', { title: 'Updated', description: 'Updated detail' })}
      >
        Update
      </button>
      <Toast.Viewport />
    </>
  );
}

function TimedDemo(): React.ReactElement {
  const { toast, update } = useToast();
  return (
    <>
      <button type="button" onClick={() => toast({ id: 'timed', title: 'Timed', duration: 1000 })}>
        Add timed
      </button>
      <button type="button" onClick={() => update('timed', { title: 'Timed updated' })}>
        Update timed
      </button>
      <Toast.Viewport />
    </>
  );
}

let resolvePromise: ((value: string) => void) | null = null;
let rejectPromise: ((error: unknown) => void) | null = null;

function PromiseDemo(): React.ReactElement {
  const { promise } = useToast();
  return (
    <>
      <button
        type="button"
        onClick={() => {
          const inner = new Promise<string>((resolve, reject) => {
            resolvePromise = resolve;
            rejectPromise = reject;
          });
          const pending = promise(inner, {
            loading: 'Loading',
            success: (value) => `Saved ${value}`,
            error: (error) => `Failed ${(error as Error).message}`,
          });
          void pending.catch(() => {});
        }}
      >
        Run promise
      </button>
      <Toast.Viewport />
    </>
  );
}

describe('Toast manager', () => {
  afterEach(() => vi.useRealTimers());

  it('toast.dedupe: upserts by id instead of adding a duplicate', async () => {
    const user = userEvent.setup();
    render(
      <Toast.Provider>
        <ManagerDemo />
      </Toast.Provider>,
    );
    await user.click(screen.getByRole('button', { name: 'Add' }));
    expect(screen.getByRole('status')).toHaveTextContent('First');
    await user.click(screen.getByRole('button', { name: 'Dedupe' }));
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Saved again');
    expect(screen.getByRole('status')).toHaveTextContent('Second');
    expect(screen.queryByText('First')).toBeNull();
  });

  it('toast.update: updates the toast in place', () => {
    render(
      <Toast.Provider>
        <ManagerDemo />
      </Toast.Provider>,
    );
    act(() => screen.getByRole('button', { name: 'Add' }).click());
    act(() => screen.getByRole('button', { name: 'Update' }).click());
    expect(screen.getAllByRole('status')).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent('Updated');
    expect(screen.getByRole('status')).toHaveTextContent('Updated detail');
  });

  it('toast.dedupe: refreshes the auto-dismiss timer', () => {
    vi.useFakeTimers();
    render(
      <Toast.Provider>
        <TimedDemo />
      </Toast.Provider>,
    );
    act(() => screen.getByRole('button', { name: 'Add timed' }).click());
    act(() => {
      vi.advanceTimersByTime(600);
    });
    act(() => screen.getByRole('button', { name: 'Add timed' }).click());
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('toast.update: refreshes the auto-dismiss timer', () => {
    vi.useFakeTimers();
    render(
      <Toast.Provider>
        <TimedDemo />
      </Toast.Provider>,
    );
    act(() => screen.getByRole('button', { name: 'Add timed' }).click());
    act(() => {
      vi.advanceTimersByTime(600);
    });
    act(() => screen.getByRole('button', { name: 'Update timed' }).click());
    expect(screen.getByRole('status')).toHaveTextContent('Timed updated');
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('toast.promise: moves from loading to success', async () => {
    const user = userEvent.setup();
    render(
      <Toast.Provider>
        <PromiseDemo />
      </Toast.Provider>,
    );
    await user.click(screen.getByRole('button', { name: 'Run promise' }));
    expect(screen.getByRole('status')).toHaveTextContent('Loading');
    await act(async () => {
      resolvePromise?.('Ada');
      await Promise.resolve();
      await Promise.resolve();
    });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Saved Ada'));
    expect(screen.getAllByRole('status')).toHaveLength(1);
  });

  it('toast.promise: moves from loading to error', async () => {
    const user = userEvent.setup();
    render(
      <Toast.Provider>
        <PromiseDemo />
      </Toast.Provider>,
    );
    await user.click(screen.getByRole('button', { name: 'Run promise' }));
    expect(screen.getByRole('status')).toHaveTextContent('Loading');
    await act(async () => {
      rejectPromise?.(new Error('boom'));
      await Promise.resolve();
      await Promise.resolve();
    });
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Failed boom'));
  });
});
