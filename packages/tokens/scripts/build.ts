import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildArtifacts } from './lib/format';
import { loadTokenSources } from './lib/load';

const packageDirectory = fileURLToPath(new URL('../', import.meta.url));
const sourceDirectory = join(packageDirectory, 'tokens');
const outputDirectory = join(packageDirectory, 'dist');

const sources = loadTokenSources(sourceDirectory);
const artifacts = buildArtifacts(sources);

await mkdir(outputDirectory, { recursive: true });
await Promise.all([
  writeFile(join(outputDirectory, 'tokens.css'), artifacts.tokensCss),
  writeFile(join(outputDirectory, 'light.css'), artifacts.lightCss),
  writeFile(join(outputDirectory, 'dark.css'), artifacts.darkCss),
  writeFile(join(outputDirectory, 'tailwind.css'), artifacts.tailwindCss),
  writeFile(join(outputDirectory, 'tokens.json'), artifacts.tokensJson),
  writeFile(join(outputDirectory, 'index.js'), artifacts.indexJs),
  writeFile(join(outputDirectory, 'index.d.ts'), artifacts.indexDts),
]);

console.log(`[tokens] wrote ${artifacts.tokenCount} tokens to ${outputDirectory}`);
