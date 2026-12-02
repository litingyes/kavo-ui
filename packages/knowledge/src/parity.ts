import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REPOSITORY_ROOT } from './load';
import { ParityManifest, type ParityEntry } from './schema/parity';
import type { KnowledgeBundle } from './types';

export const PARITY_SOURCE = 'packages/knowledge/parity/base-ui.json';

export interface ParityIssue {
  level: 'error' | 'warning';
  code: string;
  message: string;
  id?: string;
}

export interface ParityCounts {
  total: number;
  covered: number;
  partial: number;
  planned: number;
  excluded: number;
}

export interface ParitySummary {
  components: ParityCounts;
  utilities: ParityCounts;
  missing: ParityEntry[];
}

function formatIssues(error: {
  issues?: Array<{ path: PropertyKey[]; message: string }>;
  message: string;
}): string {
  if (!error.issues?.length) return `Invalid parity manifest: ${error.message}`;
  return `Invalid parity manifest:\n${error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n')}`;
}

export function parseParity(value: unknown, source = PARITY_SOURCE): ParityManifest {
  const parsed = ParityManifest.safeParse(value);
  if (!parsed.success) throw new Error(`${formatIssues(parsed.error)}\n  source: ${source}`);
  return parsed.data;
}

export function readParity(path: string): ParityManifest {
  if (!existsSync(path)) throw new Error(`Missing parity manifest: ${path}`);
  try {
    return parseParity(JSON.parse(readFileSync(path, 'utf8')), path);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to read parity manifest: ${message}`, { cause: error });
  }
}

export function loadParity(root = REPOSITORY_ROOT): ParityManifest {
  return readParity(join(root, PARITY_SOURCE));
}

function countEntries(entries: ParityEntry[]): ParityCounts {
  const counts: ParityCounts = {
    total: entries.length,
    covered: 0,
    partial: 0,
    planned: 0,
    excluded: 0,
  };
  for (const entry of entries) counts[entry.status] += 1;
  return counts;
}

export function summarizeParity(parity: ParityManifest): ParitySummary {
  const entries = [...parity.components, ...parity.utilities];
  return {
    components: countEntries(parity.components),
    utilities: countEntries(parity.utilities),
    missing: entries.filter((entry) => entry.status === 'planned' || entry.status === 'partial'),
  };
}

/**
 * Cross-check the upstream ledger against Kavo's component knowledge. The
 * schema already guarantees shape and count; this pass guarantees that a
 * `covered` or `partial` claim points at a real Kavo component and that no
 * Kavo component is missing from the ledger.
 */
export function validateParity(
  parity: ParityManifest,
  bundle: Pick<KnowledgeBundle, 'components'>,
): ParityIssue[] {
  const issues: ParityIssue[] = [];
  const knownIds = new Set(bundle.components.map((entry) => entry.id));
  const referenced = new Set<string>();

  const add = (entry: ParityEntry, code: string, message: string): void => {
    issues.push({ level: 'error', code, message, id: entry.id });
  };

  for (const entry of parity.components) {
    if (entry.status === 'covered' || entry.status === 'partial') {
      if (entry.kavo.length === 0) {
        add(entry, 'parity.kavo-missing', 'covered/partial components need at least one kavo id.');
      }
      for (const id of entry.kavo) {
        referenced.add(id);
        if (!knownIds.has(id)) {
          add(entry, 'parity.kavo-unknown', `Unknown Kavo component "${id}".`);
        }
      }
    }

    if (entry.status === 'planned' && entry.kavo.length > 0) {
      add(entry, 'parity.planned-kavo', 'planned entries cannot reference Kavo components.');
    }

    if (entry.status === 'excluded' && entry.kavo.length > 0) {
      add(entry, 'parity.excluded-kavo', 'excluded entries cannot reference Kavo components.');
    }
  }

  for (const entry of parity.utilities) {
    if (entry.status === 'covered' && entry.implementation.trim().length === 0) {
      add(entry, 'parity.utility-implementation', 'covered utilities need an implementation.');
    }
    if (entry.status === 'covered' && entry.kavo.length > 0) {
      add(entry, 'parity.utility-kavo', 'utilities cannot reference component manifests.');
    }
  }

  for (const extension of parity.extensions) {
    if (!knownIds.has(extension.id)) {
      issues.push({
        level: 'error',
        code: 'parity.extension-unknown',
        message: `Extension "${extension.id}" has no Kavo component manifest.`,
      });
    }
    referenced.add(extension.id);
  }

  for (const id of knownIds) {
    if (!referenced.has(id)) {
      issues.push({
        level: 'error',
        code: 'parity.component-unmapped',
        message: `Kavo component "${id}" is not mapped in the parity ledger.`,
        id,
      });
    }
  }

  return issues;
}

export function hasParityErrors(issues: ParityIssue[]): boolean {
  return issues.some((issue) => issue.level === 'error');
}
