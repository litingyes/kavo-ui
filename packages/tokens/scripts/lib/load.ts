import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { TokenSources } from './format';

export function readJsonObject(path: string): Record<string, unknown> {
  const raw: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(`Expected a JSON object at ${path}.`);
  }
  return raw as Record<string, unknown>;
}

export function loadTokenSources(directory: string, version = '0.1.0'): TokenSources {
  return {
    primitive: readJsonObject(join(directory, 'primitive.tokens.json')),
    semantic: readJsonObject(join(directory, 'semantic.tokens.json')),
    dark: readJsonObject(join(directory, 'theme.dark.tokens.json')),
    component: readJsonObject(join(directory, 'component.tokens.json')),
    version,
  };
}
