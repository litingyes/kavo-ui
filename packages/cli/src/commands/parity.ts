import { hasParityErrors, readParity, summarizeParity, validateParity } from '@kavo-ui/knowledge';
import { defineCommand } from 'citty';
import { createRequire } from 'node:module';
import pc from 'picocolors';
import { printIssue, printTable } from '../format';
import { loadKnowledge } from '../knowledge';
import { parityRows, paritySummary, selectParityEntries } from '../parity-report';

const require = createRequire(import.meta.url);

export const parityCommand = defineCommand({
  meta: {
    name: 'parity',
    description: 'Report Base UI scenario coverage and validate the parity ledger',
  },
  args: {
    json: {
      type: 'boolean',
      description: 'Print the filtered ledger as JSON',
    },
    missing: {
      type: 'boolean',
      description: 'Only show planned and partial entries',
    },
    wave: {
      type: 'string',
      description: 'Filter to a wave (0-6)',
    },
    strict: {
      type: 'boolean',
      description: 'Fail when any upstream entry is still planned or partial',
    },
  },
  run({ args }) {
    const { bundle } = loadKnowledge();
    const parity = readParity(require.resolve('@kavo-ui/knowledge/parity.json'));
    const issues = validateParity(parity, bundle);
    const summary = summarizeParity(parity);

    const wave = args.wave === undefined ? undefined : Number(args.wave);
    if (wave !== undefined && (!Number.isInteger(wave) || wave < 0 || wave > 6)) {
      console.error(pc.red('Invalid --wave value. Use an integer from 0 to 6.'));
      process.exitCode = 1;
      return;
    }

    const entries = selectParityEntries(parity, {
      missing: Boolean(args.missing),
      wave,
    });

    if (args.json) {
      console.log(JSON.stringify({ summary, issues, entries }, null, 2));
    } else {
      console.log(paritySummary(parity));
      console.log('');

      if (entries.length === 0) {
        console.log(pc.yellow('No parity entries matched.'));
      } else {
        console.log(
          printTable(['status', 'wave', 'base-ui', 'kavo', 'gap / note'], parityRows(entries)),
        );
        console.log(pc.dim(`${entries.length} entr${entries.length === 1 ? 'y' : 'ies'}`));
      }
    }

    for (const issue of issues) {
      console.log(`  ${printIssue(issue.level, `${issue.code}: ${issue.message}`)}`);
    }

    if (hasParityErrors(issues)) {
      console.error(pc.red('Parity validation failed.'));
      process.exitCode = 1;
      return;
    }

    if (args.strict && summary.missing.length > 0) {
      console.error(
        pc.red(
          `Parity is incomplete: ${summary.missing.length} entry/entries are still planned or partial.`,
        ),
      );
      process.exitCode = 1;
    }
  },
});
