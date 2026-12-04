import { Button, Checkbox, Empty, Field, Input, Pagination, Table } from '@kavo-ui/react';
import * as React from 'react';

interface Member {
  name: string;
  email: string;
  role: string;
}

type SortKey = 'name' | 'role';
type SortDirection = 'ascending' | 'descending';

const members: Member[] = [
  { name: 'Ada Lovelace', email: 'ada@kavo.dev', role: 'Owner' },
  { name: 'Grace Hopper', email: 'grace@kavo.dev', role: 'Admin' },
  { name: 'Alan Turing', email: 'alan@kavo.dev', role: 'Engineer' },
  { name: 'Katherine Johnson', email: 'katherine@kavo.dev', role: 'Analyst' },
  { name: 'Margaret Hamilton', email: 'margaret@kavo.dev', role: 'Engineer' },
  { name: 'Barbara Liskov', email: 'barbara@kavo.dev', role: 'Engineer' },
  { name: 'Edsger Dijkstra', email: 'edsger@kavo.dev', role: 'Engineer' },
  { name: 'Donald Knuth', email: 'donald@kavo.dev', role: 'Analyst' },
  { name: 'John McCarthy', email: 'john@kavo.dev', role: 'Admin' },
  { name: 'Dennis Ritchie', email: 'dennis@kavo.dev', role: 'Engineer' },
  { name: 'Radia Perlman', email: 'radia@kavo.dev', role: 'Engineer' },
  { name: 'Anita Borg', email: 'anita@kavo.dev', role: 'Designer' },
];

const pageSize = 5;

function matches(member: Member, query: string): boolean {
  const value = query.trim().toLocaleLowerCase();
  if (!value) return true;
  return `${member.name} ${member.email} ${member.role}`.toLocaleLowerCase().includes(value);
}

export function DataTableExample(): React.ReactElement {
  const [query, setQuery] = React.useState('');
  const [sort, setSort] = React.useState<{ key: SortKey; direction: SortDirection }>({
    key: 'name',
    direction: 'ascending',
  });
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(() => new Set());

  const filtered = members.filter((member) => matches(member, query));
  const sorted = filtered.toSorted((left, right) => {
    const result = left[sort.key].localeCompare(right[sort.key]);
    return sort.direction === 'ascending' ? result : -result;
  });
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const rows = sorted.slice(start, start + pageSize);
  const visibleEmails = rows.map((member) => member.email);
  const allVisibleSelected =
    visibleEmails.length > 0 && visibleEmails.every((email) => selected.has(email));
  const someVisibleSelected = visibleEmails.some((email) => selected.has(email));

  const toggleVisible = (checked: boolean): void => {
    setSelected((previous) => {
      const next = new Set(previous);
      for (const email of visibleEmails) {
        if (checked) next.add(email);
        else next.delete(email);
      }
      return next;
    });
  };

  const toggleMember = (email: string, checked: boolean): void => {
    setSelected((previous) => {
      const next = new Set(previous);
      if (checked) next.add(email);
      else next.delete(email);
      return next;
    });
  };

  const updateQuery = (value: string): void => {
    setQuery(value);
    setPage(1);
  };

  const status =
    sorted.length === 0
      ? 'No members match the current filter.'
      : `Showing ${start + 1}\u2013${Math.min(start + pageSize, sorted.length)} of ${sorted.length} members · ${selected.size} selected.`;

  return (
    <section
      style={{ display: 'flex', flexDirection: 'column', gap: 'var(--kavo-space-4)' }}
      aria-label="Team directory"
    >
      <Field.Root>
        <Field.Label>Filter members</Field.Label>
        <Input
          value={query}
          onChange={(event) => {
            updateQuery(event.currentTarget.value);
          }}
          placeholder="Search name, email or role"
        />
      </Field.Root>

      <output>{status}</output>

      {sorted.length === 0 ? (
        <Empty.Root>
          <Empty.Title level={2}>No members match “{query}”</Empty.Title>
          <Empty.Description>Try a different search or clear the filter.</Empty.Description>
          <Empty.Actions>
            <Button
              variant="ghost"
              onClick={() => {
                updateQuery('');
              }}
            >
              Clear filter
            </Button>
          </Empty.Actions>
        </Empty.Root>
      ) : (
        <>
          <Table.Viewport label="Team members">
            <Table.Root>
              <Table.Caption>Team members</Table.Caption>
              <Table.Header>
                <Table.Row>
                  <Table.Head aria-label="Select">
                    <Checkbox.Root
                      aria-label="Select all members on this page"
                      checked={allVisibleSelected}
                      indeterminate={!allVisibleSelected && someVisibleSelected}
                      onCheckedChange={toggleVisible}
                    >
                      <Checkbox.Indicator />
                    </Checkbox.Root>
                  </Table.Head>
                  <Table.Head
                    sort={sort.key === 'name' ? sort.direction : undefined}
                    onSortChange={(next) => {
                      setSort({ key: 'name', direction: next });
                    }}
                  >
                    Name
                  </Table.Head>
                  <Table.Head>Email</Table.Head>
                  <Table.Head
                    sort={sort.key === 'role' ? sort.direction : undefined}
                    onSortChange={(next) => {
                      setSort({ key: 'role', direction: next });
                    }}
                  >
                    Role
                  </Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {rows.map((member) => (
                  <Table.Row key={member.email} selected={selected.has(member.email)}>
                    <Table.Cell>
                      <Checkbox.Root
                        aria-label={`Select ${member.name}`}
                        checked={selected.has(member.email)}
                        onCheckedChange={(checked) => {
                          toggleMember(member.email, checked);
                        }}
                      >
                        <Checkbox.Indicator />
                      </Checkbox.Root>
                    </Table.Cell>
                    <Table.Cell>{member.name}</Table.Cell>
                    <Table.Cell>{member.email}</Table.Cell>
                    <Table.Cell>{member.role}</Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
              <Table.Footer>
                <Table.Row>
                  <Table.Cell colSpan={4}>{selected.size} selected</Table.Cell>
                </Table.Row>
              </Table.Footer>
            </Table.Root>
          </Table.Viewport>

          <Pagination.Root label="Team members pages">
            <Pagination.List>
              <Pagination.Item>
                <Pagination.Link
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setPage(currentPage - 1);
                  }}
                >
                  Previous
                </Pagination.Link>
              </Pagination.Item>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((value) => (
                <Pagination.Item key={value}>
                  <Pagination.Link
                    current={value === currentPage}
                    onClick={() => {
                      setPage(value);
                    }}
                  >
                    {value}
                  </Pagination.Link>
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Link
                  aria-label="Next page"
                  disabled={currentPage === pageCount}
                  onClick={() => {
                    setPage(currentPage + 1);
                  }}
                >
                  Next
                </Pagination.Link>
              </Pagination.Item>
            </Pagination.List>
          </Pagination.Root>
        </>
      )}
    </section>
  );
}
