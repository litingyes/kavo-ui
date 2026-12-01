import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { extractApi } from '../src/api';
import { loadKnowledgeSources, REPOSITORY_ROOT } from '../src/load';
import type { ComponentEntry, KnowledgeBundle } from '../src/types';
import { hasErrors, validateBundle } from '../src/validate';

const outputDirectory = join(REPOSITORY_ROOT, 'packages/knowledge/dist');
const { components, patterns } = loadKnowledgeSources();

const componentsWithApi: ComponentEntry[] = components.map((entry) =>
  Object.assign({}, entry, { api: extractApi(entry.paths.source) }),
);

const bundle: KnowledgeBundle = {
  schemaVersion: '0.1.0',
  generator: '@kavo-ui/knowledge',
  components: componentsWithApi.toSorted((a, b) => a.id.localeCompare(b.id)),
  patterns: patterns.toSorted((a, b) => a.id.localeCompare(b.id)),
};

const results = validateBundle(bundle, { root: REPOSITORY_ROOT });
const errors = results.flatMap((result) =>
  result.issues
    .filter((issue) => issue.level === 'error')
    .map((issue) => `${result.id}: ${issue.code}: ${issue.message}`),
);

if (errors.length > 0) {
  console.error(`[knowledge] ${errors.length} validation error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  if (hasErrors(results)) {
    process.exitCode = 1;
    throw new Error('Knowledge build failed validation.');
  }
}

await mkdir(join(outputDirectory, 'components'), { recursive: true });
await mkdir(join(outputDirectory, 'patterns'), { recursive: true });

await Promise.all([
  writeFile(join(outputDirectory, 'knowledge.json'), `${JSON.stringify(bundle, null, 2)}\n`),
  ...bundle.components.map((entry) =>
    writeFile(
      join(outputDirectory, 'components', `${entry.id}.json`),
      `${JSON.stringify(entry, null, 2)}\n`,
    ),
  ),
  ...bundle.patterns.map((entry) =>
    writeFile(
      join(outputDirectory, 'patterns', `${entry.id.replaceAll('/', '-')}.json`),
      `${JSON.stringify(entry, null, 2)}\n`,
    ),
  ),
]);

console.log(
  `[knowledge] wrote ${bundle.components.length} component(s) and ${bundle.patterns.length} pattern(s) to ${outputDirectory}`,
);
