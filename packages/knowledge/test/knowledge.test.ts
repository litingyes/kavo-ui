import { describe, expect, it } from 'vitest';
import { loadKnowledgeSources, REPOSITORY_ROOT } from '../src/load';
import { renderEntryMarkdown } from '../src/render';
import { searchEntries } from '../src/search';
import { traceEntry } from '../src/trace';
import type { KnowledgeBundle } from '../src/types';
import { hasErrors, validateBundle } from '../src/validate';

function buildBundle(): KnowledgeBundle {
  const { components, patterns } = loadKnowledgeSources();
  return {
    schemaVersion: '0.1.0',
    generator: '@kavo/knowledge',
    components: components.map((entry) => ({ ...entry, api: [] })),
    patterns,
  };
}

describe('knowledge bundle', () => {
  it('loads the pilot components and pattern', () => {
    const bundle = buildBundle();
    expect(bundle.components.map((entry) => entry.id)).toEqual([
      'button',
      'dialog',
      'field',
      'input',
      'tabs',
    ]);
    expect(bundle.patterns.map((entry) => entry.id)).toEqual(['confirmation']);
  });

  it('passes schema, file, story and traceability validation', () => {
    const bundle = buildBundle();
    const results = validateBundle(bundle, {
      root: REPOSITORY_ROOT,
      trace: true,
    });

    for (const result of results) {
      const errors = result.issues.filter((issue) => issue.level === 'error');
      expect(errors, `${result.id}: ${JSON.stringify(result.issues)}`).toEqual([]);
    }
    expect(hasErrors(results)).toBe(false);
  });

  it('traces all dialog behaviors to test files', () => {
    const bundle = buildBundle();
    const dialog = bundle.components.find((entry) => entry.id === 'dialog');
    expect(dialog).toBeDefined();
    if (!dialog) return;

    const trace = traceEntry(dialog, REPOSITORY_ROOT);
    expect(trace.missing).toEqual([]);
    expect(trace.found).toContain('dialog.focus-trap');
    expect(trace.found).toContain('dialog.escape-to-close');
  });

  it('searches by task and by keyword', () => {
    const bundle = buildBundle();
    const entries = [...bundle.components, ...bundle.patterns];

    const confirmation = searchEntries(entries, 'confirmation');
    expect(confirmation[0]?.entry.id).toBe('confirmation');

    const modal = searchEntries(entries, 'modal');
    expect(modal.some((hit) => hit.entry.id === 'dialog')).toBe(true);
  });

  it('renders focused markdown sections', () => {
    const bundle = buildBundle();
    const dialog = bundle.components.find((entry) => entry.id === 'dialog');
    expect(dialog).toBeDefined();
    if (!dialog) return;

    const markdown = renderEntryMarkdown(dialog, ['intent', 'accessibility', 'verification']);
    expect(markdown).toContain('# Dialog');
    expect(markdown).toContain('## Intent');
    expect(markdown).toContain('## Accessibility');
    expect(markdown).toContain('## Verification');
    expect(markdown).not.toContain('## State Matrix');
  });
});
