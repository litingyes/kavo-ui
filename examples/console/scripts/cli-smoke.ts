import { execFileSync } from 'node:child_process';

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
