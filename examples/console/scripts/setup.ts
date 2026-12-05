import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

interface PackedEntry {
  version: string;
  tarball: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readPackedPackages(path: string): Record<string, PackedEntry> {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(value) || !isRecord(value.packages)) {
    throw new Error(`${path} has no packages map. Run \`pnpm pack:verify\` first.`);
  }
  const packages: Record<string, PackedEntry> = {};
  for (const [id, entry] of Object.entries(value.packages)) {
    if (
      !isRecord(entry) ||
      typeof entry.version !== 'string' ||
      typeof entry.tarball !== 'string'
    ) {
      throw new Error(`${path} has an invalid entry for "${id}".`);
    }
    packages[id] = { version: entry.version, tarball: entry.tarball };
  }
  return packages;
}

function readDirectDependencies(path: string): Record<string, string> {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(value)) throw new Error(`${path} is not a package.json.`);
  const dependencies: Record<string, string> = {};
  for (const field of ['dependencies', 'devDependencies'] as const) {
    const record = value[field];
    if (!isRecord(record)) continue;
    for (const [name, version] of Object.entries(record)) {
      if (typeof version === 'string') dependencies[name] = version;
    }
  }
  return dependencies;
}

const exampleDirectory = resolve(import.meta.dirname, '..');
const root = resolve(exampleDirectory, '../..');
const manifestPath = join(root, '.artifacts', 'pack', 'manifest.json');

if (!process.argv.includes('--no-pack')) {
  execFileSync('pnpm', ['--dir', root, 'run', 'pack:verify'], { stdio: 'inherit' });
}

if (!existsSync(manifestPath)) {
  throw new Error(
    `Missing ${manifestPath}. Run \`pnpm pack:verify\` at the repository root first.`,
  );
}

const packages = readPackedPackages(manifestPath);
const direct = readDirectDependencies(join(exampleDirectory, 'package.json'));
const overrides: string[] = [];

for (const [id, entry] of Object.entries(packages)) {
  const name = `@kavo-ui/${id}`;
  const expected = direct[name];
  if (typeof expected === 'string' && expected !== entry.version) {
    throw new Error(
      `${name} in examples/console/package.json is "${expected}" but the packed version is "${entry.version}". Update the example before running setup.`,
    );
  }
  const tarball = join('..', '..', entry.tarball).split('\\').join('/');
  overrides.push(`  '${name}': file:${tarball}`);
}

// Packed tarballs are rebuilt from the workspace on every run and are not
// byte-stable (the primitives barrel export order can change), so a frozen
// install would compare them against stale integrity in the committed
// lockfile. Refresh checksums instead; `verifyDepsBeforeRun` stays off so the
// automatic install before `pnpm run` does not hit the same stale entry.
writeFileSync(
  join(exampleDirectory, 'pnpm-workspace.yaml'),
  `packages: []\n\nverifyDepsBeforeRun: false\n\noverrides:\n${overrides.join('\n')}\n`,
);

execFileSync(
  'pnpm',
  ['install', '--ignore-scripts', '--no-frozen-lockfile', '--update-checksums'],
  {
    cwd: exampleDirectory,
    stdio: 'inherit',
  },
);

console.log(`Installed ${Object.keys(packages).length} Kavo packages from .artifacts/pack.`);
