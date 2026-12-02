import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Avatar } from './avatar';

describe('Avatar', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('avatar.image: exposes the alt text and loaded status', () => {
    render(
      <Avatar.Root>
        <Avatar.Image
          alt="Ada Lovelace"
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
        />
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>,
    );
    const image = screen.getByRole('img', { name: 'Ada Lovelace' });
    fireEvent.load(image);
    expect(image).toHaveAttribute('data-status', 'loaded');
    expect(screen.queryByText('AL')).not.toBeInTheDocument();
  });

  it('avatar.fallback: renders when the image fails', () => {
    render(
      <Avatar.Root>
        <Avatar.Image alt="Ada Lovelace" src="broken" />
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>,
    );
    const image = screen.getByRole('img', { name: 'Ada Lovelace' });
    fireEvent.error(image);
    expect(screen.getByText('AL')).toBeVisible();
  });

  it('avatar.fallback-delay: waits before showing the fallback', () => {
    vi.useFakeTimers();
    render(
      <Avatar.Root delayMs={300}>
        <Avatar.Fallback>AL</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.queryByText('AL')).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.getByText('AL')).toBeVisible();
  });

  it('avatar.status: reports loading changes', () => {
    const onLoadingStatusChange = vi.fn<(status: string) => void>();
    render(
      <Avatar.Root onLoadingStatusChange={onLoadingStatusChange}>
        <Avatar.Image
          alt="Ada Lovelace"
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
        />
      </Avatar.Root>,
    );
    expect(onLoadingStatusChange).toHaveBeenCalledWith('loading');
  });
});
