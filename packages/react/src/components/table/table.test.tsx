import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Table } from './table';

describe('UI Table', () => {
  it('table.native-semantics: keeps native table roles, caption and column headers', () => {
    render(
      <Table.Viewport label="Team members">
        <Table.Root>
          <Table.Caption>Team members</Table.Caption>
          <Table.Header>
            <Table.Row>
              <Table.Head>Name</Table.Head>
              <Table.Head>Role</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>Ada Lovelace</Table.Cell>
              <Table.Cell>Owner</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Table.Viewport>,
    );

    expect(screen.getByRole('table', { name: 'Team members' })).toBeVisible();
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
    expect(screen.getByRole('cell', { name: 'Ada Lovelace' })).toBeVisible();
  });

  it('table.viewport: exposes a named, focusable scroll region', () => {
    render(
      <Table.Viewport label="Team members">
        <Table.Root>
          <Table.Body>
            <Table.Row>
              <Table.Cell>Ada</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </Table.Viewport>,
    );

    const region = screen.getByRole('region', { name: 'Team members' });
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region).toHaveClass('kavo-table-container');
  });

  it('table.sort: writes aria-sort to the header and calls the change handler', () => {
    const onSortChange = vi.fn<(next: 'ascending' | 'descending') => void>();
    render(
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.Head sort="ascending" onSortChange={onSortChange}>
              Name
            </Table.Head>
          </Table.Row>
        </Table.Header>
      </Table.Root>,
    );

    const header = screen.getByRole('columnheader', { name: 'Name' });
    expect(header).toHaveAttribute('aria-sort', 'ascending');

    const button = screen.getByRole('button', { name: 'Name' });
    fireEvent.click(button);
    expect(onSortChange).toHaveBeenCalledWith('descending');

    fireEvent.click(button);
    expect(onSortChange).toHaveBeenLastCalledWith('descending');
  });

  it('table.selection: exposes selected rows as data state without aria-selected', () => {
    render(
      <Table.Root>
        <Table.Body>
          <Table.Row selected>
            <Table.Cell>Ada</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    const row = screen.getByRole('row');
    expect(row).toHaveAttribute('data-state', 'selected');
    expect(row).not.toHaveAttribute('aria-selected');
  });

  it('table.density: forwards density, striped and sticky header state', () => {
    const { container, rerender } = render(
      <Table.Root density="sm" striped stickyHeader>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Ada</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );

    const table = container.firstElementChild;
    expect(table).toHaveClass('kavo-table');
    expect(table).toHaveAttribute('data-density', 'sm');
    expect(table).toHaveAttribute('data-striped');
    expect(table).toHaveAttribute('data-sticky-header');

    rerender(
      <Table.Root>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Ada</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>,
    );
    expect(container.firstElementChild).toHaveAttribute('data-density', 'md');
    expect(container.firstElementChild).not.toHaveAttribute('data-striped');
  });
});
