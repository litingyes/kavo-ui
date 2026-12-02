import {
  summarizeParity,
  type ParityCounts,
  type ParityEntry,
  type ParityManifest,
} from '@kavo-ui/knowledge';

export interface ParityFilter {
  missing?: boolean;
  wave?: number;
}

function countText(value: ParityCounts): string {
  return `covered ${value.covered} | partial ${value.partial} | planned ${value.planned} | excluded ${value.excluded}`;
}

function noteFor(entry: ParityEntry): string {
  if (entry.status === 'covered') {
    const excluded = entry.excludedScenarios.length + entry.excludedParts.length;
    return excluded > 0 ? `${excluded} deliberate exclusion(s) — see ledger` : '—';
  }
  const candidates = [
    entry.gaps[0],
    entry.notes,
    entry.excludedScenarios[0]?.scenario,
    entry.reason,
  ];
  return candidates.find(Boolean) ?? '—';
}

export function selectParityEntries(
  parity: ParityManifest,
  filter: ParityFilter = {},
): ParityEntry[] {
  return [...parity.components, ...parity.utilities].filter((entry) => {
    if (filter.missing && entry.status !== 'planned' && entry.status !== 'partial') return false;
    if (filter.wave !== undefined && entry.wave !== filter.wave) return false;
    return true;
  });
}

export function parityRows(entries: ParityEntry[]): string[][] {
  return entries.map((entry) => [
    entry.status,
    entry.wave === null ? '—' : String(entry.wave),
    entry.id,
    entry.kavo.length > 0 ? entry.kavo.join(', ') : '—',
    noteFor(entry),
  ]);
}

export function paritySummary(parity: ParityManifest): string {
  const summary = summarizeParity(parity);

  const byWave = new Map<number, number>();
  for (const entry of summary.missing) {
    if (entry.wave === null) continue;
    byWave.set(entry.wave, (byWave.get(entry.wave) ?? 0) + 1);
  }
  const waveText = [...byWave.entries()]
    .toSorted(([left], [right]) => left - right)
    .map(([wave, count]) => `wave ${wave}: ${count}`)
    .join(' | ');

  return [
    `Base UI ${parity.library.version} — ${summary.components.total} components / ${summary.utilities.total} utilities`,
    `components: ${countText(summary.components)}`,
    `utilities: ${countText(summary.utilities)}`,
    `missing: ${summary.missing.length}${waveText ? ` (${waveText})` : ''}`,
  ].join('\n');
}
