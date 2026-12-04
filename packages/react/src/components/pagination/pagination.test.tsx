import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Pagination } from './pagination';

describe('UI Pagination', () => {
  it('pagination.nav: names the navigation landmark and lists pages', () => {
    render(
      <Pagination.Root label="Search results pages">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link current>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>,
    );

    expect(screen.getByRole('navigation', { name: 'Search results pages' })).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  it('pagination.current: marks the current page without making it a control', () => {
    render(
      <Pagination.Root>
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link current>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>,
    );

    const current = screen.getByText('1');
    expect(current).toHaveAttribute('aria-current', 'page');
    expect(current).toHaveAttribute('data-current');
    expect(current.tagName).toBe('SPAN');
    expect(screen.queryByRole('button', { name: '1' })).toBeNull();
    expect(screen.getByRole('button', { name: '2' })).toBeVisible();
  });

  it('pagination.ellipsis: hides the overflow marker from assistive technology', () => {
    const { container } = render(
      <Pagination.Root>
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Ellipsis />
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>,
    );

    const ellipsis = container.querySelector('[data-kavo-pagination-ellipsis]');
    expect(ellipsis).toHaveAttribute('aria-hidden', 'true');
    expect(ellipsis).toHaveClass('kavo-pagination-ellipsis');
  });

  it('pagination.disabled: renders a disabled button that cannot activate', () => {
    render(
      <Pagination.Root>
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link aria-label="Previous page" disabled>
              Previous
            </Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>,
    );

    const previous = screen.getByRole('button', { name: 'Previous page' });
    expect(previous).toBeDisabled();
    expect(previous).toHaveAttribute('data-disabled');
  });

  it('pagination.links: renders anchors for hrefs and buttons otherwise', () => {
    render(
      <Pagination.Root>
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link href="/page/2">2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>3</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>,
    );

    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('href', '/page/2');
    expect(screen.getByRole('button', { name: '3' })).toBeVisible();
  });

  it('pagination.sizes: forwards the size to the navigation', () => {
    const { container, rerender } = render(
      <Pagination.Root size="sm">
        <Pagination.List />
      </Pagination.Root>,
    );

    expect(container.firstElementChild).toHaveClass('kavo-pagination');
    expect(container.firstElementChild).toHaveAttribute('data-size', 'sm');

    rerender(
      <Pagination.Root>
        <Pagination.List />
      </Pagination.Root>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-size', 'md');
  });
});
