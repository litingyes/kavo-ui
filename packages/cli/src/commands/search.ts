import { searchEntries } from '@kavo-ui/knowledge';
import { defineCommand } from 'citty';
import pc from 'picocolors';
import { printTable } from '../format';
import { loadKnowledge } from '../knowledge';

export const searchCommand = defineCommand({
  meta: {
    name: 'search',
    description: 'Search components and patterns by task or keyword',
  },
  args: {
    query: {
      type: 'positional',
      description: 'What you are trying to build',
      required: true,
    },
  },
  run({ args }) {
    const { bundle } = loadKnowledge();
    const hits = searchEntries([...bundle.components, ...bundle.patterns], args.query);

    if (hits.length === 0) {
      console.log(pc.yellow(`No matches for "${args.query}".`));
      return;
    }

    console.log(
      printTable(
        ['score', 'id', 'kind', 'status', 'summary'],
        hits.map((hit) => [
          String(hit.score),
          hit.entry.id,
          hit.entry.kind,
          hit.entry.manifest.status,
          hit.entry.manifest.identity.summary,
        ]),
      ),
    );
  },
});
