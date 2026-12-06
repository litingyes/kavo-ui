import type { TokenRecord } from './types';

const groupOrder = ['--color-', '--radius-', '--font-', '--shadow-'] as const;

/**
 * Build the optional Tailwind v4 adapter from `$extensions.kavo.tailwind`.
 * Names are grouped and sorted so the artifact is stable across runs.
 */
export function renderTailwind(records: TokenRecord): string {
  const lines: string[] = ['@theme inline {'];
  for (const group of groupOrder) {
    const entries = Object.values(records)
      .flatMap((record) =>
        (record.tailwind ?? [])
          .filter((name) => name.startsWith(group))
          .map((name) => ({ name, cssVar: record.cssVar })),
      )
      .toSorted((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) lines.push(`  ${entry.name}: var(${entry.cssVar});`);
  }
  lines.push('}', '');
  return lines.join('\n');
}
