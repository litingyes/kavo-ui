import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import type { KnowledgeBundle } from '@kavo-ui/knowledge';

export interface LoadedKnowledge {
  bundle: KnowledgeBundle;
  knowledgePath: string;
  repositoryRoot: string;
  isKavoRepository: boolean;
}

/** The repository-only markers are absent from an installed package. */
export function isKavoRepository(root: string): boolean {
  return existsSync(join(root, 'packages', 'knowledge', 'components'));
}

const require = createRequire(import.meta.url);

export function loadKnowledge(): LoadedKnowledge {
  const knowledgePath = require.resolve('@kavo-ui/knowledge/knowledge.json');
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- generated bundle is validated by @kavo-ui/knowledge before publish.
  const bundle = JSON.parse(readFileSync(knowledgePath, 'utf8')) as KnowledgeBundle;
  const repositoryRoot = resolve(dirname(knowledgePath), '../../..');
  return {
    bundle,
    knowledgePath,
    repositoryRoot,
    isKavoRepository: isKavoRepository(repositoryRoot),
  };
}
