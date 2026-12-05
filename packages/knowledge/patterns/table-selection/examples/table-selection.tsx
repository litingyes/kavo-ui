import { AlertDialog, Badge, Button, Checkbox, Table } from '@kavo-ui/react';
import * as React from 'react';

interface Member {
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
}

const initialMembers: Member[] = [
  { name: 'Ada Lovelace', email: 'ada@kavo.dev', status: 'Active' },
  { name: 'Grace Hopper', email: 'grace@kavo.dev', status: 'Active' },
  { name: 'Alan Turing', email: 'alan@kavo.dev', status: 'Active' },
];

export function TableSelectionExample(): React.ReactElement {
  const [members, setMembers] = React.useState<Member[]>(initialMembers);
  const [selected, setSelected] = React.useState<ReadonlySet<string>>(() => new Set());
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const cancelRef = React.useRef<HTMLButtonElement>(null);

  const visibleEmails = members.map((member) => member.email);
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

  const deactivate = (): void => {
    setMembers((previous) =>
      previous.map((member) =>
        selected.has(member.email) ? { ...member, status: 'Inactive' } : member,
      ),
    );
    setSelected(new Set());
  };

  return (
    <section
      aria-label="Team members selection"
      style={{ display: 'grid', gap: 'var(--kavo-space-4)', inlineSize: 'min(36rem, 90vw)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--kavo-space-3)' }}>
        <Button
          variant="destructive"
          disabled={selected.size === 0}
          onClick={() => {
            setConfirmOpen(true);
          }}
        >
          Deactivate selected
        </Button>
        <output>{selected.size} selected</output>
      </div>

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
              <Table.Head>Name</Table.Head>
              <Table.Head>Status</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {members.map((member) => (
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
                <Table.Cell>
                  <Badge variant={member.status === 'Active' ? 'success' : 'neutral'} dot>
                    {member.status}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.Viewport>

      <AlertDialog.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Content initialFocusRef={cancelRef}>
            <AlertDialog.Header>
              <AlertDialog.Title>Deactivate members?</AlertDialog.Title>
              <AlertDialog.Description>
                {selected.size} selected member{selected.size === 1 ? '' : 's'} will be marked
                Inactive.
              </AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Close ref={cancelRef} variant="secondary">
                Cancel
              </AlertDialog.Close>
              <AlertDialog.Close variant="destructive" onClick={deactivate}>
                Deactivate
              </AlertDialog.Close>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </section>
  );
}
