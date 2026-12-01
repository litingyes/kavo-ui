import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { KnowledgeEntry } from './types';

export interface TraceResult {
  found: string[];
  missing: string[];
}

/**
 * Check that every behavior testId appears in one of the declared test files.
 * This is the evidence link between the manifest contract and executable tests.
 */
export function traceEntry(entry: KnowledgeEntry, root = process.cwd()): TraceResult {
  const rules =
    entry.manifest.kind === 'component' ? entry.manifest.behavior : entry.manifest.behaviors;
  const ids = [...new Set(rules.flatMap((rule) => rule.testIds))].toSorted();

  const contents = entry.paths.testFiles.map((file) => {
    try {
      return readFileSync(join(root, file), 'utf8');
    } catch {
      return '';
    }
  });

  const found: string[] = [];
  const missing: string[] = [];
  for (const id of ids) {
    if (contents.some((content) => content.includes(id))) {
      found.push(id);
    } else {
      missing.push(id);
    }
  }
  return { found, missing };
}
