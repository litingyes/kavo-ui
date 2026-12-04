import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Empty } from './empty';

describe('UI Empty', () => {
  it('empty.announce: exposes a status region only when requested', () => {
    const { container, rerender } = render(
      <Empty.Root>
        <Empty.Title>No results</Empty.Title>
      </Empty.Root>,
    );
    expect(container.firstElementChild).not.toHaveAttribute('role');

    rerender(
      <Empty.Root announce>
        <Empty.Title>No results</Empty.Title>
      </Empty.Root>,
    );
    expect(container.firstElementChild).toHaveAttribute('role', 'status');
  });

  it('empty.heading: renders the requested heading level', () => {
    render(
      <Empty.Root>
        <Empty.Title level={2}>No projects found</Empty.Title>
        <Empty.Description>Try another search.</Empty.Description>
      </Empty.Root>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'No projects found' })).toBeVisible();
    expect(screen.getByText('Try another search.').tagName).toBe('P');
  });

  it('empty.parts: renders every styled part hook and hides decorative media', () => {
    const { container } = render(
      <Empty.Root>
        <Empty.Media>
          <svg aria-hidden="true" />
        </Empty.Media>
        <Empty.Title>No results</Empty.Title>
        <Empty.Actions>Actions</Empty.Actions>
      </Empty.Root>,
    );

    expect(container.firstElementChild).toHaveClass('kavo-empty');
    const media = container.querySelector('[data-kavo-empty-media]');
    expect(media).toHaveClass('kavo-empty-media');
    expect(media).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('[data-kavo-empty-title]')).toHaveClass('kavo-empty-title');
    expect(container.querySelector('[data-kavo-empty-actions]')).toHaveClass('kavo-empty-actions');
  });
});
