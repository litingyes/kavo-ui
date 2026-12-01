import { defineCommand, runMain } from 'citty';
import { inspectCommand } from './commands/inspect';
import { listCommand } from './commands/list';
import { searchCommand } from './commands/search';
import { validateCommand } from './commands/validate';

const main = defineCommand({
  meta: {
    name: 'kavo',
    version: '0.1.0',
    description: 'Kavo UI knowledge and validation CLI',
  },
  subCommands: {
    list: listCommand,
    search: searchCommand,
    inspect: inspectCommand,
    validate: validateCommand,
  },
});

await runMain(main);
