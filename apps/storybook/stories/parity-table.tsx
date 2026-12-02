import type * as React from 'react';
import parity from '../../../packages/knowledge/parity/base-ui.json';

interface ParityEntry {
  id: string;
  name: string;
  status: string;
  wave: number | null;
  kavo: string[];
  gaps: string[];
  notes: string;
  excludedScenarios: Array<{ scenario: string }>;
  reason: string;
}

const statusColor: Record<string, string> = {
  covered: 'var(--kavo-color-success-text)',
  partial: 'var(--kavo-color-warning-text)',
  planned: 'var(--kavo-color-text-muted)',
  excluded: 'var(--kavo-color-danger-text)',
};

function count(entries: ParityEntry[], status: string): number {
  return entries.filter((entry) => entry.status === status).length;
}

function noteFor(entry: ParityEntry): string {
  const candidates = [
    entry.gaps[0],
    entry.notes,
    entry.excludedScenarios[0]?.scenario,
    entry.reason,
  ];
  return candidates.find(Boolean) ?? '—';
}

function Status({ value }: { value: string }): React.ReactElement {
  return <span style={{ color: statusColor[value] ?? 'inherit', fontWeight: 600 }}>{value}</span>;
}

function EntriesTable({ entries }: { entries: ParityEntry[] }): React.ReactElement {
  const sorted = [...entries].toSorted((left, right) => {
    if (left.wave !== right.wave) return (left.wave ?? 99) - (right.wave ?? 99);
    return left.name.localeCompare(right.name);
  });

  return (
    <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
      <thead>
        <tr style={{ textAlign: 'left' }}>
          <th style={{ borderBottom: '1px solid var(--kavo-color-border-default)', padding: 6 }}>
            Wave
          </th>
          <th style={{ borderBottom: '1px solid var(--kavo-color-border-default)', padding: 6 }}>
            Base UI
          </th>
          <th style={{ borderBottom: '1px solid var(--kavo-color-border-default)', padding: 6 }}>
            Status
          </th>
          <th style={{ borderBottom: '1px solid var(--kavo-color-border-default)', padding: 6 }}>
            Kavo
          </th>
          <th style={{ borderBottom: '1px solid var(--kavo-color-border-default)', padding: 6 }}>
            Gap / note
          </th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((entry) => {
          const note = noteFor(entry);
          return (
            <tr key={entry.id} style={{ verticalAlign: 'top' }}>
              <td style={{ borderBottom: '1px solid var(--kavo-color-border-subtle)', padding: 6 }}>
                {entry.wave ?? '—'}
              </td>
              <td style={{ borderBottom: '1px solid var(--kavo-color-border-subtle)', padding: 6 }}>
                {entry.name}
                <div style={{ color: 'var(--kavo-color-text-muted)', fontSize: 11 }}>
                  {entry.id}
                </div>
              </td>
              <td style={{ borderBottom: '1px solid var(--kavo-color-border-subtle)', padding: 6 }}>
                <Status value={entry.status} />
              </td>
              <td style={{ borderBottom: '1px solid var(--kavo-color-border-subtle)', padding: 6 }}>
                {entry.kavo.length > 0 ? entry.kavo.join(', ') : '—'}
              </td>
              <td style={{ borderBottom: '1px solid var(--kavo-color-border-subtle)', padding: 6 }}>
                {note}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function ParityTable(): React.ReactElement {
  return (
    <div>
      <p style={{ fontSize: 14 }}>
        Snapshot: Base UI {parity.library.version} ({parity.library.snapshot}). The ledger is
        authored in <code>packages/knowledge/parity/base-ui.json</code> and validated by{' '}
        <code>pnpm kavo parity</code>.
      </p>

      <h2>Components ({parity.components.length})</h2>
      <p style={{ fontSize: 13 }}>
        covered {count(parity.components, 'covered')} · partial{' '}
        {count(parity.components, 'partial')} · planned {count(parity.components, 'planned')} ·
        excluded {count(parity.components, 'excluded')}
      </p>
      <EntriesTable entries={parity.components} />

      <h2>Utilities ({parity.utilities.length})</h2>
      <EntriesTable entries={parity.utilities} />

      <h2>Global exclusions</h2>
      <ul>
        {parity.exclusions.map((exclusion) => (
          <li key={exclusion.reason}>
            <strong>{exclusion.scope}</strong>: {exclusion.reason}
          </li>
        ))}
      </ul>
    </div>
  );
}
