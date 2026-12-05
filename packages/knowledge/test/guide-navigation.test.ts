import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadKnowledgeSources, REPOSITORY_ROOT } from '../src/load';
import type { ComponentEntry } from '../src/types';

interface GuideEntry {
  id: string;
  paths: { guide: string };
}

function readGuide(entry: GuideEntry): string {
  return readFileSync(join(REPOSITORY_ROOT, entry.paths.guide), 'utf8');
}

function guideTitle(entry: GuideEntry): string {
  const source = readGuide(entry);
  const matches = [...source.matchAll(/<Meta\b[^>]*?\btitle=(?:"([^"]+)"|'([^']+)')/gu)];

  expect(
    matches,
    `${entry.id}: ${entry.paths.guide} must declare exactly one <Meta title="…" />`,
  ).toHaveLength(1);

  return matches[0]?.[1] ?? matches[0]?.[2] ?? '';
}

function storyTitle(entry: ComponentEntry): string {
  const source = readFileSync(join(REPOSITORY_ROOT, entry.paths.storyFile), 'utf8');
  const match = source.match(/\btitle:\s*(['"])(.*?)\1/u);

  expect(match, `${entry.id}: ${entry.paths.storyFile} must declare a title`).not.toBeNull();

  return match?.[2] ?? '';
}

const { components, patterns } = loadKnowledgeSources();

describe('Storybook guide navigation', () => {
  it('keeps every component guide under its component group', () => {
    for (const entry of components) {
      const prefix = `${storyTitle(entry)}/`;
      const title = guideTitle(entry);

      expect(
        title.startsWith(prefix),
        `${entry.id}: guide title "${title}" must start with "${prefix}"`,
      ).toBe(true);
    }
  });

  it('keeps every pattern guide under the Patterns group', () => {
    for (const entry of patterns) {
      const title = guideTitle(entry);

      expect(
        title.startsWith('Patterns/'),
        `${entry.id}: guide title "${title}" must start with "Patterns/"`,
      ).toBe(true);
    }
  });

  it('does not reintroduce a top-level Guides section or duplicate titles', () => {
    const titles = [...components, ...patterns].map((entry) => guideTitle(entry));

    expect(titles.filter((title) => title.startsWith('Guides/'))).toEqual([]);
    expect(new Set(titles).size, `duplicate guide titles: ${titles.join(', ')}`).toBe(
      titles.length,
    );
  });
});
