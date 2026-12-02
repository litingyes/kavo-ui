import { describe, expect, it } from 'vitest';
import { entryKindLabel, entrySummary, printTable, statusLabel } from '../src/format';
import { loadKnowledge } from '../src/knowledge';

function requireFirst<T>(values: T[]): T {
  const [first] = values;
  if (first === undefined) throw new Error('Expected at least one item.');
  return first;
}

describe('CLI knowledge loading', () => {
  it('resolves the generated knowledge bundle and repository root', () => {
    const { bundle, knowledgePath, repositoryRoot } = loadKnowledge();
    expect(bundle.components.length).toBe(21);
    expect(bundle.patterns.length).toBe(1);
    expect(knowledgePath).toContain('knowledge.json');
    expect(repositoryRoot.endsWith('kavo-ui')).toBe(true);
  });
});

describe('CLI formatting', () => {
  it('renders a plain text table', () => {
    const table = printTable(
      ['id', 'status'],
      [
        ['button', 'beta'],
        ['dialog', 'beta'],
      ],
    );
    expect(table).toContain('id');
    expect(table).toContain('button');
    expect(table).toContain('dialog');
  });

  it('labels status and entry metadata', () => {
    const { bundle } = loadKnowledge();
    const entry = requireFirst(bundle.components);
    expect(entry).toBeDefined();

    expect(statusLabel(entry.manifest.status)).toBe(entry.manifest.status);
    expect(entryKindLabel(entry)).toBe('component');
    expect(entrySummary(entry)).toBe(entry.manifest.identity.summary);
  });
});
