import {
  Badge,
  Button,
  Dialog,
  Empty,
  Field,
  Input,
  Menu,
  Pagination,
  Table,
} from '@kavo-ui/react';
import { useMemo, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import {
  filterMembers,
  formatDate,
  pageCountFor,
  pageSlice,
  type Member,
  type MemberStatus,
} from '../data';

const STATUS_VARIANTS: Record<MemberStatus, 'success' | 'info' | 'neutral'> = {
  Active: 'success',
  Invited: 'info',
  Inactive: 'neutral',
};

export interface MembersScreenProps {
  members: Member[];
  onDelete: (member: Member) => void;
}

export function MembersScreen({ members, onDelete }: MembersScreenProps): ReactElement {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState<Member | null>(null);
  const filtered = useMemo(() => filterMembers(members, query), [members, query]);
  const pages = pageCountFor(filtered.length);
  const currentPage = Math.min(page, pages);
  const visible = pageSlice(filtered, currentPage);

  function handleQuery(next: string): void {
    setQuery(next);
    setPage(1);
  }

  function confirmDelete(): void {
    if (!pendingDelete) return;
    onDelete(pendingDelete);
    setPendingDelete(null);
  }

  return (
    <section className="screen" aria-labelledby="members-heading">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 id="members-heading">Members</h2>
            <p>Everyone with access to this workspace.</p>
          </div>
          <span className="result-count" aria-live="polite">
            {filtered.length} of {members.length}
          </span>
        </div>
        <div className="card-content">
          <div className="toolbar">
            <Field.Root className="search-field">
              <Field.Label>Search members</Field.Label>
              <Input
                type="search"
                value={query}
                onChange={(event) => handleQuery(event.target.value)}
                placeholder="Name, email or role"
              />
            </Field.Root>
          </div>

          {filtered.length === 0 ? (
            <Empty.Root announce>
              <Empty.Title>No members match “{query}”</Empty.Title>
              <Empty.Description>
                Try a different name, email or role, or clear the search.
              </Empty.Description>
              <Empty.Actions>
                <Button variant="ghost" onClick={() => handleQuery('')}>
                  Clear search
                </Button>
              </Empty.Actions>
            </Empty.Root>
          ) : (
            <>
              <MembersTable members={visible} onRequestDelete={setPendingDelete} />
              <div className="table-footer">
                <span className="result-count">
                  Page {currentPage} of {pages}
                </span>
                <MembersPagination page={currentPage} pages={pages} onChange={setPage} />
              </div>
            </>
          )}
        </div>
      </div>

      <DeleteMemberDialog
        member={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </section>
  );
}

interface MembersTableProps {
  members: Member[];
  onRequestDelete: (member: Member) => void;
}

function MembersTable({ members, onRequestDelete }: MembersTableProps): ReactElement {
  return (
    <Table.Viewport label="Workspace members">
      <Table.Root>
        <Table.Caption>Workspace members</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.Head scope="col">Member</Table.Head>
            <Table.Head scope="col">Role</Table.Head>
            <Table.Head scope="col">Status</Table.Head>
            <Table.Head scope="col">Joined</Table.Head>
            <Table.Head scope="col">
              <span className="sr-only">Actions</span>
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {members.map((member) => (
            <MemberRow key={member.id} member={member} onRequestDelete={onRequestDelete} />
          ))}
        </Table.Body>
      </Table.Root>
    </Table.Viewport>
  );
}

interface MemberRowProps {
  member: Member;
  onRequestDelete: (member: Member) => void;
}

function MemberRow({ member, onRequestDelete }: MemberRowProps): ReactElement {
  return (
    <Table.Row>
      <Table.Cell>
        <div className="member-cell">
          <span className="member-name">{member.name}</span>
          <span className="member-email">{member.email}</span>
        </div>
      </Table.Cell>
      <Table.Cell>{member.role}</Table.Cell>
      <Table.Cell>
        <Badge dot variant={STATUS_VARIANTS[member.status]}>
          {member.status}
        </Badge>
      </Table.Cell>
      <Table.Cell>
        <time dateTime={member.joinedAt}>{formatDate(member.joinedAt)}</time>
      </Table.Cell>
      <Table.Cell>
        <div className="table-actions">
          <Menu.Root>
            <Menu.Trigger aria-label={`Actions for ${member.name}`}>Actions</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item onSelect={() => onRequestDelete(member)}>Delete member</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </Table.Cell>
    </Table.Row>
  );
}

interface MembersPaginationProps {
  page: number;
  pages: number;
  onChange: (page: number) => void;
}

function MembersPagination({ page, pages, onChange }: MembersPaginationProps): ReactElement {
  return (
    <Pagination.Root label="Members pages" size="sm">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
          >
            Previous
          </Pagination.Link>
        </Pagination.Item>
        {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
          <Pagination.Item key={number}>
            <Pagination.Link current={number === page} onClick={() => onChange(number)}>
              {number}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Link
            aria-label="Next page"
            disabled={page >= pages}
            onClick={() => onChange(page + 1)}
          >
            Next
          </Pagination.Link>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  );
}

interface DeleteMemberDialogProps {
  member: Member | null;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteMemberDialog({
  member,
  onCancel,
  onConfirm,
}: DeleteMemberDialogProps): ReactElement {
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog.Root
      open={member !== null}
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
      closeOnOutsidePress={false}
    >
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Content role="alertdialog" size="sm" initialFocusRef={cancelRef}>
          <Dialog.Header>
            <Dialog.Title>Delete member?</Dialog.Title>
            <Dialog.Description>
              {member
                ? `${member.name} will lose access to this workspace. This cannot be undone.`
                : 'This cannot be undone.'}
            </Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer>
            <Dialog.Close ref={cancelRef}>Cancel</Dialog.Close>
            <Button variant="destructive" onClick={onConfirm}>
              Delete member
            </Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
