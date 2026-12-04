import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const TASKS = {
  t1: { slug: 't1-role-filter', title: 'T1 — Role filter' },
  t2: { slug: 't2-bulk-deactivate', title: 'T2 — Bulk deactivate' },
  t3: { slug: 't3-profile-form', title: 'T3 — Profile validation' },
  t4: { slug: 't4-invite-member', title: 'T4 — Invite member' },
} as const;

type TaskId = keyof typeof TASKS;
type Condition = 'knowledge' | 'package';

const CONDITIONS: readonly Condition[] = ['knowledge', 'package'];
const ROOT = resolve(import.meta.dirname, '..');
const EXAMPLE = join(ROOT, 'examples', 'console');
const PACK = join(ROOT, '.artifacts', 'pack');
const RUNS = join(ROOT, '.artifacts', 'bench');

interface PackedEntry {
  version: string;
  tarball: string;
}

interface PackedManifest {
  packages: Record<string, PackedEntry>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function readJsonObject(path: string): Record<string, unknown> {
  const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (!isRecord(value)) throw new Error(`${path} is not a JSON object.`);
  return value;
}

function readPackedManifest(): PackedManifest {
  const value = readJsonObject(join(PACK, 'manifest.json'));
  if (!isRecord(value.packages)) throw new Error('Packed manifest has no packages map.');
  const packages: Record<string, PackedEntry> = {};
  for (const [id, entry] of Object.entries(value.packages)) {
    if (
      !isRecord(entry) ||
      typeof entry.version !== 'string' ||
      typeof entry.tarball !== 'string'
    ) {
      throw new Error(`Packed manifest has an invalid entry for "${id}".`);
    }
    packages[id] = { version: entry.version, tarball: entry.tarball };
  }
  return { packages };
}

function isTaskId(value: string): value is TaskId {
  return value in TASKS;
}

function isCondition(value: string): value is Condition {
  return (CONDITIONS as readonly string[]).includes(value);
}

function sha256(path: string): string {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

const { values } = parseArgs({
  options: {
    task: { type: 'string' },
    condition: { type: 'string' },
    id: { type: 'string' },
  },
});

const task = values.task;
const condition = values.condition;
const id = values.id;

if (!task || !isTaskId(task)) throw new Error('Pass --task t1|t2|t3|t4.');
if (!condition || !isCondition(condition)) throw new Error('Pass --condition knowledge|package.');
if (!id || !/^[a-z0-9-]+$/u.test(id)) throw new Error('Pass a kebab-case --id.');

const taskInfo = TASKS[task];
const run = join(RUNS, id);

rmSync(run, { recursive: true, force: true });
mkdirSync(run, { recursive: true });

cpSync(join(EXAMPLE, 'src'), join(run, 'src'), { recursive: true });
for (const file of [
  'index.html',
  'tsconfig.json',
  'vite.config.ts',
  'vitest.config.ts',
  'vitest.bench.config.ts',
  'README.md',
]) {
  cpSync(join(EXAMPLE, file), join(run, file));
}
if (existsSync(join(EXAMPLE, 'pnpm-lock.yaml'))) {
  cpSync(join(EXAMPLE, 'pnpm-lock.yaml'), join(run, 'pnpm-lock.yaml'));
}

const manifest = readPackedManifest();
const packageJson = readJsonObject(join(EXAMPLE, 'package.json'));
if (condition === 'package') {
  const devDependencies = packageJson.devDependencies;
  if (isRecord(devDependencies)) {
    delete devDependencies['@kavo-ui/cli'];
  }
}
writeFileSync(join(run, 'package.json'), `${JSON.stringify(packageJson, null, 2)}\n`);

const overrides = Object.entries(manifest.packages).map(
  ([pkg, entry]) => `  '@kavo-ui/${pkg}': file:${join(ROOT, entry.tarball)}`,
);
writeFileSync(
  join(run, 'pnpm-workspace.yaml'),
  `packages: []\n\noverrides:\n${overrides.join('\n')}\n`,
);

const taskText = readFileSync(
  join(ROOT, 'docs', 'benchmarks', 'tasks', `${taskInfo.slug}.md`),
  'utf8',
);
const conditionText =
  condition === 'knowledge'
    ? `## Kavo knowledge

- Read \`KAVO_SKILL.md\` in this directory before you start.
- The Kavo CLI is installed. Use \`pnpm exec kavo list\`, \`pnpm exec kavo search <query>\` and
  \`pnpm exec kavo inspect <id> --section intent,behavior,api\` to read the system knowledge.
- \`README.md\` documents the consumer setup and composition rules.`
    : `## Package only

- You have the app, \`README.md\` and the TypeScript types in \`node_modules/@kavo-ui/*\`.
- There is no Kavo skill, no component guide and no Kavo CLI in this project. Work from the README
  and the types.`;

writeFileSync(
  join(run, 'BRIEF.md'),
  `# Benchmark run ${id}

You are a coding agent adding one feature to a standalone React app.

${conditionText}

${taskText}

## Rules

- Work only inside this directory.
- Do not install packages. Do not edit \`package.json\`, \`pnpm-workspace.yaml\` or
  \`pnpm-lock.yaml\`.
- Do not add a second UI library.
- Use the existing Kavo components; keep the base app behavior working.
- Run \`pnpm typecheck\` and \`pnpm test\` before you finish.
- Finish with a short report: what changed, what you ran, anything that was missing or confusing.
`,
);

if (condition === 'knowledge') {
  cpSync(join(ROOT, 'skills', 'kavo-ui', 'SKILL.md'), join(run, 'KAVO_SKILL.md'));
}

execFileSync('pnpm', ['install', '--ignore-scripts'], { cwd: run, stdio: 'inherit' });

const hashes: Record<string, string | null> = {};
for (const file of ['package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml']) {
  const path = join(run, file);
  hashes[file] = existsSync(path) ? sha256(path) : null;
}

let baseCommit = 'unknown';
try {
  baseCommit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
} catch {
  // A run outside a git checkout is still usable; the report records "unknown".
}

writeFileSync(
  join(run, 'baseline.json'),
  `${JSON.stringify({ id, task, condition, baseCommit, hashes }, null, 2)}\n`,
);

console.log(`Prepared ${id} (${task}, ${condition}) in ${run}.`);
