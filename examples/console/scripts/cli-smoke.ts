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

function kavoOutput(args: string[]): string {
  return execFileSync('pnpm', ['exec', 'kavo', ...args], { encoding: 'utf8' });
}

const guide = kavoOutput(['inspect', 'dialog', '--section', 'guide']);
if (!guide.includes('## Guide') || !guide.includes('Focus and dismissal')) {
  throw new Error('kavo inspect must render the embedded guide from the installed package.');
}

const examples = kavoOutput(['inspect', 'dialog', '--section', 'examples']);
if (!examples.includes('## Examples') || !examples.includes('```tsx')) {
  throw new Error('kavo inspect must render the embedded examples from the installed package.');
}

const recipe = kavoOutput(['inspect', 'select-field', '--section', 'guide']);
if (!recipe.includes('## Recipe') || !recipe.includes('Select.Root')) {
  throw new Error(
    'kavo inspect must render the Select in Field recipe from the installed package.',
  );
}

console.log('kavo inspect → guide, examples and recipe available from tarballs');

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
