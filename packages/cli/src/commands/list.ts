import { defineCommand } from 'citty';
import pc from 'picocolors';
import { printTable } from '../format';
import { loadKnowledge } from '../knowledge';

export const listCommand = defineCommand({
  meta: {
    name: 'list',
    description: 'List Kavo components and patterns',
  },
  args: {
    kind: {
      type: 'string',
      description: 'Filter by kind: component or pattern',
    },
    status: {
      type: 'string',
      description: 'Filter by status: experimental, beta, stable or deprecated',
    },
  },
  run({ args }) {
    const { bundle } = loadKnowledge();
    let entries = [...bundle.components, ...bundle.patterns];

    if (args.kind) entries = entries.filter((entry) => entry.kind === args.kind);
    if (args.status) entries = entries.filter((entry) => entry.manifest.status === args.status);

    entries.sort((a, b) => a.id.localeCompare(b.id));

    if (entries.length === 0) {
      console.log(pc.yellow('No entries matched.'));
      return;
    }

    console.log(
      printTable(
        ['id', 'kind', 'status', 'summary'],
        entries.map((entry) => [
          entry.id,
          entry.kind,
          entry.manifest.status,
          entry.manifest.identity.summary,
        ]),
      ),
    );
    console.log(pc.dim(`${entries.length} entr${entries.length === 1 ? 'y' : 'ies'}`));
  },
});
