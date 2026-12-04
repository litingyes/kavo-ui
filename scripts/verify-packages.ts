#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const ARTIFACTS = join(ROOT, '.artifacts', 'pack');
const PACKAGES = ['tokens', 'core', 'primitives', 'react', 'knowledge', 'cli'] as const;
const PRINTABLE = process.argv.includes('--json') ? 'json' : 'text';

type Level = 'error' | 'warning';

interface Finding {
  package: string;
  code: string;
  level: Level;
  message: string;
}

interface PackedPackage {
  name: string;
  version: string;
  tarball: string;
  fileCount: number;
}

interface Report {
  generatedAt: string;
  packages: PackedPackage[];
  findings: Finding[];
}

interface PackageJson {
  name?: string;
  version?: string;
  private?: boolean;
  files: string[];
  exports?: unknown;
  bin?: unknown;
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
}

const findings: Finding[] = [];
const packed: PackedPackage[] = [];

function add(pkg: string, level: Level, code: string, message: string): void {
  findings.push({ package: pkg, code, level, message });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function stringRecord(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  const record: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry === 'string') record[key] = entry;
  }
  return record;
}

function readManifest(path: string): PackageJson {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(value)) throw new Error(`${path}: package.json is not an object.`);
  return {
    name: typeof value.name === 'string' ? value.name : undefined,
    version: typeof value.version === 'string' ? value.version : undefined,
    private: value.private === true,
    files: Array.isArray(value.files)
      ? value.files.filter((entry): entry is string => typeof entry === 'string')
      : [],
    exports: value.exports,
    bin: value.bin,
    dependencies: stringRecord(value.dependencies),
    peerDependencies: stringRecord(value.peerDependencies),
  };
}

function pack(pkg: string): string {
  const cwd = join(ROOT, 'packages', pkg);
  if (!existsSync(join(cwd, 'dist'))) {
    throw new Error(
      `packages/${pkg}/dist is missing. Run \`pnpm build\` before \`pnpm pack:verify\`.`,
    );
  }
  const before = new Set(readdirSync(ARTIFACTS));
  execFileSync('pnpm', ['pack', '--pack-destination', ARTIFACTS], {
    cwd,
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const tarball = readdirSync(ARTIFACTS).find((file) => !before.has(file) && file.endsWith('.tgz'));
  if (!tarball) throw new Error(`pnpm pack produced no tarball for packages/${pkg}.`);
  return tarball;
}

function extract(tarball: string, pkg: string): string {
  const directory = join(ARTIFACTS, pkg);
  rmSync(directory, { recursive: true, force: true });
  mkdirSync(directory, { recursive: true });
  execFileSync('tar', ['-xzf', join(ARTIFACTS, tarball), '-C', directory], { stdio: 'ignore' });
  return join(directory, 'package');
}

function collectTargets(value: unknown, targets: string[]): void {
  if (typeof value === 'string') {
    targets.push(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectTargets(item, targets);
    return;
  }
  if (isRecord(value)) {
    for (const item of Object.values(value)) collectTargets(item, targets);
  }
}

function checkExports(pkg: string, manifest: PackageJson, base: string): void {
  if (manifest.exports === undefined) {
    add(pkg, 'error', 'missing-exports', 'package.json has no exports map.');
    return;
  }
  const targets: string[] = [];
  collectTargets(manifest.exports, targets);
  for (const target of new Set(targets)) {
    if (!target.startsWith('./')) {
      add(pkg, 'error', 'invalid-export-target', `exports target "${target}" is not relative.`);
      continue;
    }
    if (!existsSync(join(base, target))) {
      add(
        pkg,
        'error',
        'missing-export-target',
        `exports target "${target}" is not in the tarball.`,
      );
    }
  }
}

function checkBin(pkg: string, manifest: PackageJson, base: string): void {
  if (manifest.bin === undefined) return;
  const bins: Array<[string, string]> = [];
  if (typeof manifest.bin === 'string') {
    bins.push([manifest.name ?? pkg, manifest.bin]);
  } else if (isRecord(manifest.bin)) {
    for (const [name, target] of Object.entries(manifest.bin)) {
      if (typeof target === 'string') bins.push([name, target]);
    }
  }
  for (const [name, target] of bins) {
    const path = join(base, target);
    if (!existsSync(path)) {
      add(
        pkg,
        'error',
        'missing-bin-target',
        `bin "${name}" target "${target}" is not in the tarball.`,
      );
      continue;
    }
    const firstLine = readFileSync(path, 'utf8').split('\n', 1)[0] ?? '';
    if (!firstLine.startsWith('#!')) {
      add(pkg, 'error', 'missing-bin-shebang', `bin "${name}" target "${target}" has no shebang.`);
    }
  }
}

function checkFiles(pkg: string, manifest: PackageJson, base: string): void {
  for (const entry of manifest.files) {
    if (!existsSync(join(base, entry))) {
      add(pkg, 'error', 'missing-files-entry', `files entry "${entry}" is not in the tarball.`);
    }
  }
}

function checkDependencies(pkg: string, manifest: PackageJson): void {
  const dependencies = { ...manifest.dependencies, ...manifest.peerDependencies };
  for (const [name, value] of Object.entries(dependencies)) {
    if (value.startsWith('workspace:')) {
      add(pkg, 'error', 'workspace-protocol', `dependency "${name}" keeps "${value}" after pack.`);
    }
    if (value.startsWith('file:')) {
      add(pkg, 'error', 'file-protocol', `dependency "${name}" keeps "${value}" after pack.`);
    }
  }
}

function checkMetadata(pkg: string, manifest: PackageJson, base: string): void {
  if (!manifest.name) add(pkg, 'error', 'missing-name', 'package.json has no name.');
  if (!manifest.version) add(pkg, 'error', 'missing-version', 'package.json has no version.');
  if (!existsSync(join(base, 'LICENSE'))) {
    add(pkg, 'warning', 'missing-license-file', 'LICENSE is not shipped in the tarball.');
  }
  if (manifest.private) {
    add(
      pkg,
      'warning',
      'private-package',
      'still `private: true`; publishing is out of scope for v0.2.',
    );
  }
}

rmSync(ARTIFACTS, { recursive: true, force: true });
mkdirSync(ARTIFACTS, { recursive: true });

for (const pkg of PACKAGES) {
  const tarball = pack(pkg);
  const base = extract(tarball, pkg);
  const manifest = readManifest(join(base, 'package.json'));
  const files = readdirSync(join(ARTIFACTS, pkg, 'package'), { recursive: true });
  packed.push({
    name: manifest.name ?? pkg,
    version: manifest.version ?? '0.0.0',
    tarball,
    fileCount: files.length,
  });

  checkMetadata(pkg, manifest, base);
  checkExports(pkg, manifest, base);
  checkBin(pkg, manifest, base);
  checkFiles(pkg, manifest, base);
  checkDependencies(pkg, manifest);
}

const report: Report = { generatedAt: new Date().toISOString(), packages: packed, findings };
writeFileSync(join(ARTIFACTS, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
writeFileSync(
  join(ARTIFACTS, 'manifest.json'),
  `${JSON.stringify(
    {
      generatedAt: report.generatedAt,
      packages: Object.fromEntries(
        packed.map((entry) => {
          const match = /^@kavo-ui\/(.+)$/u.exec(entry.name);
          const id = match?.[1] ?? entry.name;
          return [
            id,
            { version: entry.version, tarball: join('.artifacts', 'pack', entry.tarball) },
          ];
        }),
      ),
    },
    null,
    2,
  )}\n`,
);

if (PRINTABLE === 'json') {
  console.log(JSON.stringify(report, null, 2));
} else {
  for (const entry of packed) {
    console.log(
      `${entry.name.padEnd(22)} ${entry.version.padEnd(8)} ${relative(ROOT, join(ARTIFACTS, entry.tarball))} (${entry.fileCount} files)`,
    );
  }
  const errors = findings.filter((finding) => finding.level === 'error');
  const warnings = findings.filter((finding) => finding.level === 'warning');
  for (const finding of errors) {
    console.error(`error   ${finding.package} ${finding.code}: ${finding.message}`);
  }
  for (const finding of warnings) {
    console.log(`warning ${finding.package} ${finding.code}: ${finding.message}`);
  }
  console.log(
    `\n${packed.length} packages, ${errors.length} error(s), ${warnings.length} warning(s).`,
  );
}

process.exitCode = findings.some((finding) => finding.level === 'error') ? 1 : 0;
