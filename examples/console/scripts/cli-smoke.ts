import { execFileSync, spawnSync } from 'node:child_process';

const commands = [
  ['list'],
  ['inspect', 'dialog', '--section', 'intent'],
  ['search', 'confirmation'],
  ['parity', '--missing'],
];

for (const args of commands) {
  execFileSync('pnpm', ['exec', 'kavo', ...args], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  console.log(`kavo ${args.join(' ')} → ok`);
}

const validation = spawnSync('pnpm', ['exec', 'kavo', 'validate', '--trace'], {
  encoding: 'utf8',
});
const output = `${validation.stdout}${validation.stderr}`;

if (validation.status !== 1 || !output.includes('validates the Kavo repository')) {
  throw new Error(
    `kavo validate should fail with the repository-only message in a consumer project.\n${output}`,
  );
}

console.log('kavo validate → repository-only message (exit 1)');
