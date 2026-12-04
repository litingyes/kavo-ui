import { Table } from '@kavo-ui/react';
import * as React from 'react';

const members = [
  { name: 'Ada Lovelace', role: 'Owner' },
  { name: 'Grace Hopper', role: 'Admin' },
  { name: 'Alan Turing', role: 'Engineer' },
];

export function MembersTable(): React.ReactElement {
  return (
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
          {members.map((member) => (
            <Table.Row key={member.name}>
              <Table.Cell>{member.name}</Table.Cell>
              <Table.Cell>{member.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell colSpan={2}>{members.length} members</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
    </Table.Viewport>
  );
}
