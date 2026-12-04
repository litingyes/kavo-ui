import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const TASKS = {
  t1: 't1-role-filter',
  t2: 't2-bulk-deactivate',
  t3: 't3-profile-form',
  t4: 't4-invite-member',
} as const;

type TaskId = keyof typeof TASKS;

const ROOT = resolve(import.meta.dirname, '..');
const RUNS = join(ROOT, '.artifacts', 'bench');
const RESULTS = join(ROOT, 'docs', 'benchmarks', 'results');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readJsonObject(path: string): Record<string, unknown> {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(value)) throw new Error(`${path} is not a JSON object.`);
  return value;
}

function sha256(path: string): string {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function isTaskId(value: string): value is TaskId {
  return value in TASKS;
}

function countMatches(text: string, pattern: RegExp): number {
  return [...text.matchAll(pattern)].length;
}

function runCommand(command: string, args: string[], cwd: string): { ok: boolean; output: string } {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  const output = `${result.stdout ?? ''}${result.stderr ?? ''}`;
  return { ok: result.status === 0, output };
}

const { values } = parseArgs({
  options: {
    id: { type: 'string' },
    task: { type: 'string' },
  },
});

const id = values.id;
const task = values.task;

if (!id || !/^[a-z0-9-]+$/u.test(id)) throw new Error('Pass a kebab-case --id.');
if (!task || !isTaskId(task)) throw new Error('Pass --task t1|t2|t3|t4.');

const run = join(RUNS, id);
if (!existsSync(run)) throw new Error(`Missing run directory: ${run}`);

const baseline = readJsonObject(join(run, 'baseline.json'));
const baselineHashes = baseline.hashes;
if (!isRecord(baselineHashes)) throw new Error('baseline.json has no hashes.');

const hashes: Record<string, boolean> = {};
for (const file of ['package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml']) {
  const path = join(run, file);
  const expected = baselineHashes[file];
  hashes[file] = existsSync(path) && typeof expected === 'string' && sha256(path) === expected;
}

const acceptanceDirectory = join(run, 'bench', 'acceptance');
mkdirSync(acceptanceDirectory, { recursive: true });
const testFile = `${TASKS[task]}.test.tsx`;
const acceptanceSource = join(ROOT, 'docs', 'benchmarks', 'acceptance', testFile);
writeFileSync(join(acceptanceDirectory, testFile), readFileSync(acceptanceSource));

const typecheck = runCommand('pnpm', ['run', 'typecheck'], run);
const build = runCommand('pnpm', ['run', 'build'], run);
const acceptance = runCommand(
  'pnpm',
  ['exec', 'vitest', 'run', '--config', 'vitest.bench.config.ts', `bench/acceptance/${testFile}`],
  run,
);

const diff = spawnSync(
  'git',
  ['diff', '--no-index', '--unified=3', join(ROOT, 'examples', 'console', 'src'), join(run, 'src')],
  { encoding: 'utf8' },
);
const patch = diff.stdout;
writeFileSync(join(run, 'diff.patch'), patch);

const added = patch
  .split('\n')
  .filter((line) => line.startsWith('+') && !line.startsWith('+++'))
  .map((line) => line.slice(1))
  .join('\n');

const signals = {
  addedLines: added.split('\n').filter(Boolean).length,
  kavoImports: countMatches(added, /from '@kavo-ui\/react'/gu),
  handRolledControls: countMatches(added, /<(?:button|input|select|table|dialog)\b/gu),
  rawColors: countMatches(added, /#[0-9a-f]{3,8}\b/giu),
  inlineStyles: countMatches(added, /style=\{\{/gu),
  rawPx: countMatches(added, /\b\d+(?:\.\d+)?px\b/gu),
};

const metrics = {
  runId: id,
  task,
  condition: baseline.condition,
  baseCommit: baseline.baseCommit,
  packageJsonUnchanged: hashes['package.json'] === true,
  workspaceUnchanged: hashes['pnpm-workspace.yaml'] === true,
  lockfileUnchanged: hashes['pnpm-lock.yaml'] === true,
  typecheck: typecheck.ok,
  build: build.ok,
  acceptance: acceptance.ok,
  acceptanceOutput: acceptance.ok ? '' : acceptance.output.slice(-3000),
  signals,
  reviewerScore: null as number | null,
  reviewerScores: null as Record<string, number> | null,
  notes: '',
};

mkdirSync(RESULTS, { recursive: true });
writeFileSync(join(RESULTS, `${id}.json`), `${JSON.stringify(metrics, null, 2)}\n`);
writeFileSync(join(run, 'metrics.json'), `${JSON.stringify(metrics, null, 2)}\n`);

console.log(
  JSON.stringify(
    { id, typecheck: typecheck.ok, build: build.ok, acceptance: acceptance.ok, signals },
    null,
    2,
  ),
);
