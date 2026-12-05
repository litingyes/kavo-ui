import { describe, expect, it } from 'vitest';
import { loadKnowledgeSources, REPOSITORY_ROOT } from '../src/load';
import { renderEntryMarkdown } from '../src/render';
import { searchEntries } from '../src/search';
import { traceEntry } from '../src/trace';
import type { KnowledgeBundle } from '../src/types';
import { hasErrors, validateBundle, validateEntry } from '../src/validate';

function buildBundle(): KnowledgeBundle {
  const { components, patterns } = loadKnowledgeSources();
  return {
    schemaVersion: '0.1.0',
    generator: '@kavo-ui/knowledge',
    components: components.map((entry) => Object.assign({}, entry, { api: [] })),
    patterns,
  };
}

interface IssueLike {
  code: string;
  message: string;
}

function hasIssue(result: { issues: IssueLike[] }, code: string, text = ''): boolean {
  return result.issues.some((issue) => issue.code === code && issue.message.includes(text));
}

function requireEntry<T extends { id: string }>(entries: T[], id: string): T {
  const entry = entries.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`Expected the ${id} entry in the knowledge bundle.`);
  return entry;
}

describe('knowledge bundle', () => {
  it('loads the component catalog and pattern', () => {
    const bundle = buildBundle();
    expect(bundle.components.map((entry) => entry.id)).toEqual([
      'accordion',
      'alert-dialog',
      'autocomplete',
      'avatar',
      'badge',
      'breadcrumb',
      'button',
      'card',
      'checkbox',
      'checkbox-group',
      'collapsible',
      'combobox',
      'context-menu',
      'dialog',
      'drawer',
      'empty',
      'field',
      'fieldset',
      'form',
      'input',
      'menu',
      'menubar',
      'meter',
      'navigation-menu',
      'number-field',
      'otp-field',
      'pagination',
      'popover',
      'preview-card',
      'progress',
      'radio-group',
      'scroll-area',
      'select',
      'separator',
      'skeleton',
      'slider',
      'switch',
      'table',
      'tabs',
      'toast',
      'toggle',
      'toggle-group',
      'toolbar',
      'tooltip',
    ]);
    expect(bundle.patterns.map((entry) => entry.id)).toEqual([
      'confirmation',
      'data-table',
      'dialog-form',
      'select-field',
      'table-selection',
    ]);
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
    const dialog = requireEntry(bundle.components, 'dialog');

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
    const dialog = requireEntry(bundle.components, 'dialog');

    const markdown = renderEntryMarkdown(dialog, ['intent', 'accessibility', 'verification']);
    expect(markdown).toContain('# Dialog');
    expect(markdown).toContain('## Intent');
    expect(markdown).toContain('## Accessibility');
    expect(markdown).toContain('## Verification');
    expect(markdown).not.toContain('## State Matrix');
  });

  it('renders embedded guides and examples', () => {
    const bundle = buildBundle();
    const dialog = requireEntry(bundle.components, 'dialog');
    const confirmation = requireEntry(bundle.patterns, 'confirmation');

    const componentMarkdown = renderEntryMarkdown(dialog, ['guide', 'examples']);
    expect(componentMarkdown).toContain('## Guide');
    expect(componentMarkdown).toContain('Focus and dismissal');
    expect(componentMarkdown).toContain('## Examples');
    expect(componentMarkdown).toContain('### `./examples/confirmation.tsx`');
    expect(componentMarkdown).toContain('```tsx');
    expect(componentMarkdown).not.toContain('@storybook/addon-docs');

    const patternMarkdown = renderEntryMarkdown(confirmation, ['guide']);
    expect(patternMarkdown).toContain('## Recipe');
    expect(patternMarkdown).toContain('## Rules');
  });

  it('requires automated visual coverage for beta', () => {
    const bundle = buildBundle();
    const entry = structuredClone(requireEntry(bundle.components, 'button'));
    entry.manifest.verification.visual = false;

    const result = validateEntry(entry, { root: REPOSITORY_ROOT });

    expect(hasIssue(result, 'gate.visual')).toBe(true);
  });

  it('requires visual review screenshots to exist', () => {
    const bundle = buildBundle();
    const entry = structuredClone(requireEntry(bundle.components, 'button'));
    entry.manifest.verification.visualReview = [
      {
        date: '2026-12-04',
        environment: 'storybook-static, Chromium 143, 1280x720',
        reviewer: 'model:deepseek-v4.1-flash',
        result: 'pass',
        themes: ['light', 'dark'],
        screenshots: ['packages/knowledge/evidence/visual/button/missing.png'],
        notes: '',
        issues: [],
      },
    ];

    const result = validateEntry(entry, { root: REPOSITORY_ROOT });

    expect(hasIssue(result, 'visual.screenshot-missing')).toBe(true);
  });

  it('requires a passing visual review for stable', () => {
    const bundle = buildBundle();
    const entry = structuredClone(requireEntry(bundle.components, 'button'));
    entry.manifest.status = 'stable';
    entry.manifest.verification.visual = true;
    entry.manifest.verification.visualReview = [];
    entry.manifest.verification.a11y.manual = [
      {
        date: '2026-12-03',
        environment: 'macOS 26, Safari 26, VoiceOver',
        reviewer: 'Liting',
        result: 'pass',
        notes: '',
        issues: [],
      },
    ];

    const result = validateEntry(entry, { root: REPOSITORY_ROOT });

    expect(hasIssue(result, 'gate.visual-review')).toBe(true);
  });

  it('fails when an anatomy part is not demonstrated by a story', () => {
    const bundle = buildBundle();
    const entry = structuredClone(requireEntry(bundle.components, 'otp-field'));
    entry.manifest.verification.partWaivers = [];

    const result = validateEntry(entry, { root: REPOSITORY_ROOT });

    expect(hasIssue(result, 'story.part-missing', 'Separator')).toBe(true);
  });
});
