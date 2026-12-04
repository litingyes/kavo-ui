import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Checkbox } from '../checkbox';
import { Empty } from '../empty';
import { Table } from './table';

const meta = {
  title: 'Components/Table',
  component: Table.Root,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

interface Member {
  name: string;
  email: string;
  role: string;
}

const members: Member[] = [
  { name: 'Ada Lovelace', email: 'ada@kavo.dev', role: 'Owner' },
  { name: 'Grace Hopper', email: 'grace@kavo.dev', role: 'Admin' },
  { name: 'Alan Turing', email: 'alan@kavo.dev', role: 'Engineer' },
  { name: 'Katherine Johnson', email: 'katherine@kavo.dev', role: 'Analyst' },
];

interface MembersTableProps {
  density?: 'sm' | 'md' | 'lg';
  striped?: boolean;
  stickyHeader?: boolean;
  viewportStyle?: React.CSSProperties;
}

function MembersTable({
  density = 'md',
  striped = false,
  stickyHeader = false,
  viewportStyle,
}: MembersTableProps): React.ReactElement {
  return (
    <Table.Viewport label="Team members" style={viewportStyle}>
      <Table.Root density={density} striped={striped} stickyHeader={stickyHeader}>
        <Table.Caption>Team members</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Name</Table.Head>
            <Table.Head>Email</Table.Head>
            <Table.Head>Role</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {members.map((member) => (
            <Table.Row key={member.email}>
              <Table.Cell>{member.name}</Table.Cell>
              <Table.Cell>{member.email}</Table.Cell>
              <Table.Cell>{member.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell colSpan={3}>{members.length} members</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
    </Table.Viewport>
  );
}

function SortableTable(): React.ReactElement {
  const [sort, setSort] = React.useState<{
    key: 'name' | 'role';
    direction: 'ascending' | 'descending';
  }>({ key: 'name', direction: 'ascending' });

  const rows = members.toSorted((left, right) => {
    const result = left[sort.key].localeCompare(right[sort.key]);
    return sort.direction === 'ascending' ? result : -result;
  });

  return (
    <Table.Viewport label="Sorted team members">
      <Table.Root>
        <Table.Caption>Team members, sorted by {sort.key}</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head
              sort={sort.key === 'name' ? sort.direction : undefined}
              onSortChange={(next) => setSort({ key: 'name', direction: next })}
            >
              Name
            </Table.Head>
            <Table.Head>Email</Table.Head>
            <Table.Head
              sort={sort.key === 'role' ? sort.direction : undefined}
              onSortChange={(next) => setSort({ key: 'role', direction: next })}
            >
              Role
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((member) => (
            <Table.Row key={member.email}>
              <Table.Cell>{member.name}</Table.Cell>
              <Table.Cell>{member.email}</Table.Cell>
              <Table.Cell>{member.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.Viewport>
  );
}

function SelectedTable(): React.ReactElement {
  return (
    <Table.Viewport label="Team members with selection">
      <Table.Root>
        <Table.Caption>Team members</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Selected</Table.Head>
            <Table.Head>Name</Table.Head>
            <Table.Head>Role</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {members.map((member) => (
            <Table.Row key={member.email} selected={member.name === 'Ada Lovelace'}>
              <Table.Cell>
                <Checkbox.Root
                  aria-label={`Select ${member.name}`}
                  defaultChecked={member.name === 'Ada Lovelace'}
                >
                  <Checkbox.Indicator />
                </Checkbox.Root>
              </Table.Cell>
              <Table.Cell>{member.name}</Table.Cell>
              <Table.Cell>{member.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Table.Viewport>
  );
}

function EmptyTable(): React.ReactElement {
  return (
    <Table.Viewport label="Archived projects">
      <Table.Root>
        <Table.Caption>Archived projects</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head>Project</Table.Head>
            <Table.Head>Archived</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell colSpan={2}>
              <Empty.Root>
                <Empty.Title level={4}>No archived projects</Empty.Title>
                <Empty.Description>Archived projects will appear here.</Empty.Description>
              </Empty.Root>
            </Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </Table.Viewport>
  );
}

export const Default: Story = {
  render: () => <MembersTable />,
};

export const Sortable: Story = {
  render: () => <SortableTable />,
};

export const Striped: Story = {
  render: () => <MembersTable striped />,
};

export const Dense: Story = {
  render: () => <MembersTable density="sm" />,
};

export const StickyHeader: Story = {
  render: () => <MembersTable stickyHeader viewportStyle={{ maxBlockSize: '10rem' }} />,
};

export const Selected: Story = {
  render: () => <SelectedTable />,
};

export const EmptyState: Story = {
  render: () => <EmptyTable />,
};
