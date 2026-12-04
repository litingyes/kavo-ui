export const ROLES = ['Admin', 'Editor', 'Viewer'] as const;
export type Role = (typeof ROLES)[number];

export const STATUSES = ['Active', 'Invited', 'Inactive'] as const;
export type MemberStatus = (typeof STATUSES)[number];

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: MemberStatus;
  joinedAt: string;
}

export const PAGE_SIZE = 10;

const SEED: ReadonlyArray<readonly [string, Role, MemberStatus, string]> = [
  ['Ada Lovelace', 'Admin', 'Active', '2024-01-12'],
  ['Grace Hopper', 'Admin', 'Active', '2024-02-03'],
  ['Alan Turing', 'Editor', 'Active', '2024-02-18'],
  ['Katherine Johnson', 'Editor', 'Active', '2024-03-01'],
  ['Margaret Hamilton', 'Editor', 'Active', '2024-03-22'],
  ['Linus Torvalds', 'Viewer', 'Invited', '2024-04-05'],
  ['Barbara Liskov', 'Viewer', 'Active', '2024-04-19'],
  ['Donald Knuth', 'Editor', 'Inactive', '2024-05-02'],
  ['Frances Allen', 'Viewer', 'Active', '2024-05-16'],
  ['Tim Berners-Lee', 'Admin', 'Active', '2024-06-01'],
  ['Radia Perlman', 'Editor', 'Active', '2024-06-14'],
  ['Ken Thompson', 'Viewer', 'Inactive', '2024-06-28'],
  ['Dennis Ritchie', 'Editor', 'Active', '2024-07-09'],
  ['Anita Borg', 'Viewer', 'Invited', '2024-07-21'],
  ['Shafi Goldwasser', 'Viewer', 'Active', '2024-08-04'],
  ['Leslie Lamport', 'Editor', 'Active', '2024-08-18'],
  ['Sophie Wilson', 'Viewer', 'Active', '2024-09-02'],
  ['Guido van Rossum', 'Editor', 'Inactive', '2024-09-15'],
  ['Adele Goldberg', 'Viewer', 'Active', '2024-09-29'],
  ['Bjarne Stroustrup', 'Editor', 'Active', '2024-10-11'],
  ['Jean Bartik', 'Viewer', 'Invited', '2024-10-25'],
  ['Evelyn Boyd Granville', 'Viewer', 'Active', '2024-11-08'],
  ['Hedy Lamarr', 'Admin', 'Inactive', '2024-11-22'],
];

export const initialMembers: Member[] = SEED.map(([name, role, status, joinedAt], index) => ({
  id: `member-${index + 1}`,
  name,
  email: `${name.toLowerCase().replaceAll(' ', '.')}@example.com`,
  role,
  status,
  joinedAt,
}));

export function filterMembers(members: Member[], query: string): Member[] {
  const needle = query.trim().toLowerCase();
  if (needle.length === 0) return members;
  return members.filter((member) =>
    `${member.name} ${member.email} ${member.role}`.toLowerCase().includes(needle),
  );
}

export function pageCountFor(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

export function pageSlice(members: Member[], page: number): Member[] {
  const start = (page - 1) * PAGE_SIZE;
  return members.slice(start, start + PAGE_SIZE);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(`${value}T00:00:00Z`),
  );
}
