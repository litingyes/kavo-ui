import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readKnowledgeDocs } from './docs';
import { ComponentManifest } from './schema/component';
import { PatternManifest } from './schema/pattern';
import type { ComponentEntry, KnowledgeEntry, PatternEntry } from './types';

/** Repository root, derived from packages/knowledge/src/load.ts. */
export const REPOSITORY_ROOT = fileURLToPath(new URL('../../../', import.meta.url));

export interface LoadOptions {
  componentsDirectory?: string;
  patternsDirectory?: string;
}

function repoRelative(path: string): string {
  return relative(REPOSITORY_ROOT, path).split('\\').join('/');
}

function readJson(path: string): unknown {
  return JSON.parse(readFileSync(path, 'utf8')) as unknown;
}

function resolveManifestPath(manifestDirectory: string, value: string): string {
  return resolve(manifestDirectory, value);
}

function resolveRepoPath(value: string): string {
  return resolve(REPOSITORY_ROOT, value);
}

function childDirectories(directory: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(directory, entry.name))
    .toSorted();
}

function formatIssues(
  id: string,
  error: { issues?: Array<{ path: PropertyKey[]; message: string }>; message: string },
): string {
  if (!error.issues?.length) return `Invalid manifest for "${id}": ${error.message}`;
  return `Invalid manifest for "${id}":\n${error.issues
    .map((issue) => `  - ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n')}`;
}

export function loadComponentDirectory(directory: string): ComponentEntry {
  const manifestPath = join(directory, 'component.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`Missing component.json in ${directory}.`);
  }

  const parsed = ComponentManifest.safeParse(readJson(manifestPath));
  if (!parsed.success) {
    throw new Error(formatIssues(directory, parsed.error));
  }
  const manifest = parsed.data;

  const source = resolveRepoPath(manifest.implementation.source);
  const guide = resolveManifestPath(directory, manifest.documentation.guide);
  const exampleSources = manifest.documentation.examples.map((path) => ({
    path,
    file: resolveManifestPath(directory, path),
  }));
  const storyFile = resolveRepoPath(manifest.verification.storyFile);
  const testFiles = manifest.verification.testFiles.map((file) => resolveRepoPath(file));

  return {
    kind: 'component',
    id: manifest.id,
    manifest,
    api: [],
    docs: readKnowledgeDocs(guide, exampleSources),
    paths: {
      directory: repoRelative(directory),
      source: repoRelative(source),
      guide: repoRelative(guide),
      examples: exampleSources.map((example) => repoRelative(example.file)),
      storyFile: repoRelative(storyFile),
      testFiles: testFiles.map((file) => repoRelative(file)),
    },
  };
}

export function loadPatternDirectory(directory: string): PatternEntry {
  const manifestPath = join(directory, 'pattern.json');
  if (!existsSync(manifestPath)) {
    throw new Error(`Missing pattern.json in ${directory}.`);
  }

  const parsed = PatternManifest.safeParse(readJson(manifestPath));
  if (!parsed.success) {
    throw new Error(formatIssues(directory, parsed.error));
  }
  const manifest = parsed.data;

  const guide = resolveManifestPath(directory, manifest.documentation.guide);
  const exampleSources = manifest.documentation.examples.map((path) => ({
    path,
    file: resolveManifestPath(directory, path),
  }));
  const storyFile = resolveRepoPath(manifest.verification.storyFile);
  const testFiles = manifest.verification.testFiles.map((file) => resolveRepoPath(file));

  return {
    kind: 'pattern',
    id: manifest.id,
    manifest,
    api: [],
    docs: readKnowledgeDocs(guide, exampleSources),
    paths: {
      directory: repoRelative(directory),
      source: '',
      guide: repoRelative(guide),
      examples: exampleSources.map((example) => repoRelative(example.file)),
      storyFile: repoRelative(storyFile),
      testFiles: testFiles.map((file) => repoRelative(file)),
    },
  };
}

export function loadKnowledgeSources(options: LoadOptions = {}): {
  components: ComponentEntry[];
  patterns: PatternEntry[];
} {
  const componentsDirectory =
    options.componentsDirectory ?? join(REPOSITORY_ROOT, 'packages/knowledge/components');
  const patternsDirectory =
    options.patternsDirectory ?? join(REPOSITORY_ROOT, 'packages/knowledge/patterns');

  const components = childDirectories(componentsDirectory).map((directory) =>
    loadComponentDirectory(directory),
  );
  const patterns = childDirectories(patternsDirectory).map((directory) =>
    loadPatternDirectory(directory),
  );

  return { components, patterns };
}

export function entryDirectory(entry: KnowledgeEntry): string {
  return dirname(join(REPOSITORY_ROOT, entry.paths.directory, 'component.json'));
}
