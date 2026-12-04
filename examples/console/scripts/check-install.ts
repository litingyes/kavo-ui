import { existsSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const exampleDirectory = resolve(import.meta.dirname, '..');
const root = resolve(exampleDirectory, '../..');
const modules = join(exampleDirectory, 'node_modules', '@kavo-ui');
const failures: string[] = [];
const linked = new Map<string, string>();

for (const id of ['tokens', 'react', 'cli']) {
  const path = join(modules, id);
  if (!existsSync(path)) {
    failures.push(`@kavo-ui/${id} is not installed. Run \`pnpm setup\` in examples/console.`);
    continue;
  }
  linked.set(id, realpathSync(path));
}

function siblingFrom(base: string, id: string): string | undefined {
  const directory = linked.get(base);
  if (!directory) return undefined;
  const path = join(dirname(directory), id);
  if (!existsSync(path)) {
    failures.push(`@kavo-ui/${id} is missing from the packed install of @kavo-ui/${base}.`);
    return undefined;
  }
  return realpathSync(path);
}

const core = siblingFrom('react', 'core');
const primitives = siblingFrom('react', 'primitives');
const knowledge = siblingFrom('cli', 'knowledge');
if (core) linked.set('core', core);
if (primitives) linked.set('primitives', primitives);
if (knowledge) linked.set('knowledge', knowledge);

for (const id of ['tokens', 'core', 'primitives', 'react', 'knowledge', 'cli']) {
  const resolved = linked.get(id);
  if (!resolved) continue;
  if (resolved.startsWith(`${join(root, 'packages')}/`)) {
    failures.push(`@kavo-ui/${id} resolves to workspace source: ${resolved}`);
    continue;
  }
  if (!resolved.includes('.pnpm')) {
    failures.push(`@kavo-ui/${id} does not resolve to a packed install: ${resolved}`);
    continue;
  }
  console.log(`@kavo-ui/${id.padEnd(10)} → ${relative(exampleDirectory, resolved)}`);
}

const bin = join(exampleDirectory, 'node_modules', '.bin', 'kavo');
if (!existsSync(bin)) {
  failures.push('node_modules/.bin/kavo is missing; the CLI tarball did not install.');
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`error: ${failure}`);
  process.exitCode = 1;
} else {
  console.log('All Kavo packages resolve from packed tarballs.');
}
