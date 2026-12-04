import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { REPOSITORY_ROOT } from '@kavo-ui/knowledge';
import { afterEach, describe, expect, it } from 'vitest';
import { isKavoRepository } from '../src/knowledge';

const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe('isKavoRepository', () => {
  it('recognizes the repository checkout', () => {
    expect(isKavoRepository(REPOSITORY_ROOT)).toBe(true);
  });

  it('does not treat an installed package tree as the repository', () => {
    const root = mkdtempSync(join(tmpdir(), 'kavo-consumer-'));
    temporaryDirectories.push(root);
    mkdirSync(join(root, 'node_modules', '@kavo-ui', 'knowledge'), { recursive: true });

    expect(isKavoRepository(root)).toBe(false);
  });
});
