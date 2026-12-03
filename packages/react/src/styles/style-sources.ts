import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

/** Vitest runs from the repository root; import.meta.url is not a file URL here. */
export const repositoryRoot = process.cwd();
export const stylesDirectory = join(repositoryRoot, 'packages/react/src/styles');

export function listFiles(directory: string, predicate: (path: string) => boolean): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...listFiles(path, predicate));
      continue;
    }
    if (predicate(path)) files.push(path);
  }
  return files;
}

export function isSourceFile(path: string): boolean {
  return /\.(?:ts|tsx)$/u.test(path) && !/\.(?:test|stories)\./u.test(path);
}

export function sourceFiles(): string[] {
  const roots = [
    join(repositoryRoot, 'packages/react/src'),
    join(repositoryRoot, 'packages/primitives/src'),
    join(repositoryRoot, 'packages/core/src'),
  ];
  return roots.flatMap((root) =>
    listFiles(root, (path) => isSourceFile(path) && !path.includes(`${sep}styles${sep}`)),
  );
}

export function sourceText(): string {
  return sourceFiles()
    .map((file) => readFileSync(file, 'utf8'))
    .join('\n');
}

export function collectClasses(value: string): string[] {
  const classes = new Set<string>();
  for (const match of value.matchAll(/(['"])([^'"]*)\1/gu)) {
    const literal = match[2] ?? '';
    for (const token of literal.split(/\s+/u)) {
      if (/^kavo-[a-z0-9-]+$/u.test(token)) classes.add(token);
    }
  }
  return [...classes];
}

export function collectAttributes(value: string): string[] {
  return [...new Set(value.match(/data-kavo-[a-z0-9-]+/gu) ?? [])];
}

export function collectVariables(value: string): string[] {
  return [...new Set(value.match(/--kavo-[a-z0-9-]+/gu) ?? [])];
}

function collectTokenNames(value: unknown, path: string[], names: Set<string>): void {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return;
  for (const [key, child] of Object.entries(value)) {
    if (key.startsWith('$')) continue;
    if (child && typeof child === 'object' && '$value' in child) {
      names.add(`--kavo-${[...path, key].join('-')}`);
      continue;
    }
    collectTokenNames(child, [...path, key], names);
  }
}

export function tokenVariables(): Set<string> {
  const names = new Set<string>();
  const directory = join(repositoryRoot, 'packages/tokens/tokens');
  for (const file of readdirSync(directory)) {
    if (!file.endsWith('.json')) continue;
    collectTokenNames(
      JSON.parse(readFileSync(join(directory, file), 'utf8')) as unknown,
      [],
      names,
    );
  }
  return names;
}
