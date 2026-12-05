import { describe, expect, it } from 'vitest';
import { stripStorybookGuide } from '../src/docs';
import { loadKnowledgeSources } from '../src/load';

const { components, patterns } = loadKnowledgeSources();
const entries = [...components, ...patterns];

function requireEntry<T extends { id: string }>(source: T[], id: string): T {
  const entry = source.find((candidate) => candidate.id === id);
  if (!entry) throw new Error(`Expected the ${id} entry in the knowledge sources.`);
  return entry;
}

describe('knowledge documentation', () => {
  it('embeds a non-empty guide for every component and pattern', () => {
    for (const entry of entries) {
      expect(entry.docs.guide.length, `${entry.id} has no embedded guide`).toBeGreaterThan(0);
      expect(entry.docs.guide.startsWith('# '), `${entry.id} guide has no heading`).toBe(true);
      expect(entry.docs.guide).not.toContain('@storybook/addon-docs');
      expect(entry.docs.guide).not.toContain('<Meta');
    }
  });

  it('keeps ordinary imports that appear inside guide code fences', () => {
    const button = requireEntry(components, 'button');

    expect(button.docs.guide).toContain("import { Button } from '@kavo-ui/react';");
  });

  it('embeds every example with its manifest-relative path', () => {
    for (const entry of entries) {
      expect(entry.docs.examples.map((example) => example.path)).toEqual(
        entry.manifest.documentation.examples,
      );
      for (const example of entry.docs.examples) {
        expect(example.code.length, `${entry.id} ${example.path} is empty`).toBeGreaterThan(0);
      }
    }
  });

  it('strips only the Storybook wrapper from a guide', () => {
    const source = [
      "import { Meta } from '@storybook/addon-docs/blocks';",
      '',
      '<Meta title="Components/Example/Guide" />',
      '',
      '# Example',
      '',
      '```tsx',
      "import { Button } from '@kavo-ui/react';",
      '```',
      '',
    ].join('\n');

    expect(stripStorybookGuide(source)).toBe(
      ['# Example', '', '```tsx', "import { Button } from '@kavo-ui/react';", '```'].join('\n'),
    );
  });
});
