import { existsSync, readFileSync } from 'node:fs';
import type { KnowledgeDocs, KnowledgeExample } from './types';

export interface KnowledgeExampleSource {
  /** Manifest-relative path, for example `./examples/basic.tsx`. */
  path: string;
  /** Absolute path used to read the source at build time. */
  file: string;
}

function readTextFile(path: string): string {
  if (!existsSync(path)) return '';
  return readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
}

/**
 * Guides are authored as Storybook MDX. The bundle stores plain Markdown:
 * remove the Storybook-only import and the `<Meta>` block, but keep every other
 * line — guides include real imports inside code fences.
 */
export function stripStorybookGuide(source: string): string {
  return source
    .split('\n')
    .filter(
      (line) =>
        !/^import\b[^\n]*@storybook\/addon-docs\/blocks/u.test(line) &&
        !/^\s*<Meta\b[^\n]*\/>\s*$/u.test(line),
    )
    .join('\n')
    .trim();
}

/**
 * Read the guide and examples so they ship inside knowledge.json. Missing files
 * return empty content; validation reports the error instead of crashing load.
 */
export function readKnowledgeDocs(
  guide: string,
  examples: KnowledgeExampleSource[],
): KnowledgeDocs {
  return {
    guide: stripStorybookGuide(readTextFile(guide)),
    examples: examples.map<KnowledgeExample>((example) => ({
      path: example.path,
      code: readTextFile(example.file).trim(),
    })),
  };
}
