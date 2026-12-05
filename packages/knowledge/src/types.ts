import type { ComponentManifest, PatternManifest } from './schema';

export interface ApiProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue: string | null;
  description: string;
}

export interface ApiComponent {
  name: string;
  description: string;
  props: ApiProp[];
}

export interface KnowledgePaths {
  directory: string;
  source: string;
  guide: string;
  examples: string[];
  storyFile: string;
  testFiles: string[];
}

export interface KnowledgeExample {
  /** Manifest-relative path, for example `./examples/basic.tsx`. */
  path: string;
  /** Example source, embedded so installed packages can render it. */
  code: string;
}

export interface KnowledgeDocs {
  /** Guide body with the Storybook-only wrapper removed. */
  guide: string;
  examples: KnowledgeExample[];
}

export interface ComponentEntry {
  kind: 'component';
  id: string;
  manifest: ComponentManifest;
  api: ApiComponent[];
  paths: KnowledgePaths;
  docs: KnowledgeDocs;
}

export interface PatternEntry {
  kind: 'pattern';
  id: string;
  manifest: PatternManifest;
  api: [];
  paths: KnowledgePaths;
  docs: KnowledgeDocs;
}

export type KnowledgeEntry = ComponentEntry | PatternEntry;

export interface KnowledgeBundle {
  schemaVersion: '0.1.0';
  generator: '@kavo-ui/knowledge';
  components: ComponentEntry[];
  patterns: PatternEntry[];
}
