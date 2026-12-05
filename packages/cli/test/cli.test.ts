import { renderEntryMarkdown, type KnowledgeEntry } from '@kavo-ui/knowledge';
import { describe, expect, it } from 'vitest';
import { entryKindLabel, entrySummary, printTable, statusLabel } from '../src/format';
import { loadKnowledge } from '../src/knowledge';

function requireFirst<T>(values: T[]): T {
  const [first] = values;
  if (first === undefined) throw new Error('Expected at least one item.');
  return first;
}

function requireEntry(entries: KnowledgeEntry[], id: string): KnowledgeEntry {
  const entry = entries.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`Expected the ${id} entry in the generated bundle.`);
  return entry;
}

describe('CLI knowledge loading', () => {
  it('resolves the generated knowledge bundle and repository root', () => {
    const { bundle, knowledgePath, repositoryRoot } = loadKnowledge();
    expect(bundle.components.length).toBe(44);
    expect(bundle.patterns.length).toBe(5);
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

    // The label is colorized when the test process supports color (CI forces
    // it), so assert the status text rather than the raw bytes.
    expect(statusLabel(entry.manifest.status)).toContain(entry.manifest.status);
    expect(entryKindLabel(entry)).toBe('component');
    expect(entrySummary(entry)).toBe(entry.manifest.identity.summary);
  });

  it('renders embedded guides and examples from the generated bundle', () => {
    const { bundle } = loadKnowledge();
    const dialog = requireEntry(bundle.components, 'dialog');

    const markdown = renderEntryMarkdown(dialog, ['guide', 'examples']);
    expect(markdown).toContain('## Guide');
    expect(markdown).toContain('Focus and dismissal');
    expect(markdown).toContain('## Examples');
    expect(markdown).toContain('```tsx');
    expect(markdown).not.toContain('@storybook/addon-docs');
  });
});
