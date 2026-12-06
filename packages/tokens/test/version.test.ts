import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildArtifacts } from '../scripts/lib/format';
import { loadTokenSources } from '../scripts/lib/load';

const tokenDirectory = fileURLToPath(new URL('../tokens', import.meta.url));
const packagePath = fileURLToPath(new URL('../package.json', import.meta.url));

describe('version stamp', () => {
  it('stamps the package version into tokens.json', () => {
    const manifest = JSON.parse(readFileSync(packagePath, 'utf8')) as { version: string };
    const artifacts = buildArtifacts(loadTokenSources(tokenDirectory, manifest.version));
    const json = JSON.parse(artifacts.tokensJson) as { version: string };

    expect(json.version).toBe(manifest.version);
  });
});
