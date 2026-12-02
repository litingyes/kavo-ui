import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateComponentSchema,
  generateParitySchema,
  generatePatternSchema,
} from '../src/schema/generate';

const packageDirectory = fileURLToPath(new URL('../', import.meta.url));
const schemaDirectory = join(packageDirectory, 'schema');

await mkdir(schemaDirectory, { recursive: true });
await Promise.all([
  writeFile(
    join(schemaDirectory, 'component.schema.json'),
    `${JSON.stringify(generateComponentSchema(), null, 2)}\n`,
  ),
  writeFile(
    join(schemaDirectory, 'pattern.schema.json'),
    `${JSON.stringify(generatePatternSchema(), null, 2)}\n`,
  ),
  writeFile(
    join(schemaDirectory, 'parity.schema.json'),
    `${JSON.stringify(generateParitySchema(), null, 2)}\n`,
  ),
]);

console.log(`[knowledge] wrote JSON Schema files to ${schemaDirectory}`);
