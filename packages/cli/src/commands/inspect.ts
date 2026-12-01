import {
  renderEntryMarkdown,
  searchEntries,
  type KnowledgeEntry,
  type RenderSection,
} from '@kavo-ui/knowledge';
import { defineCommand } from 'citty';
import pc from 'picocolors';
import { loadKnowledge } from '../knowledge';

const SECTIONS: RenderSection[] = [
  'intent',
  'anatomy',
  'api',
  'behavior',
  'states',
  'accessibility',
  'design',
  'verification',
];

const SECTION_SET: ReadonlySet<string> = new Set(SECTIONS);

function isRenderSection(value: string): value is RenderSection {
  return SECTION_SET.has(value);
}

function findEntry(entries: KnowledgeEntry[], id: string): KnowledgeEntry | undefined {
  return entries.find((entry) => entry.id === id);
}

export const inspectCommand = defineCommand({
  meta: {
    name: 'inspect',
    description: 'Show the knowledge for one component or pattern',
  },
  args: {
    id: {
      type: 'positional',
      description: 'Component or pattern id, for example dialog',
      required: true,
    },
    json: {
      type: 'boolean',
      description: 'Print the raw knowledge entry as JSON',
    },
    section: {
      type: 'string',
      description: `Comma-separated sections: ${SECTIONS.join(', ')}`,
    },
  },
  run({ args }) {
    const { bundle } = loadKnowledge();
    const entries = [...bundle.components, ...bundle.patterns];
    const entry = findEntry(entries, args.id);

    if (!entry) {
      console.error(pc.red(`Unknown id: ${args.id}`));
      const suggestions = searchEntries(entries, args.id).slice(0, 3);
      if (suggestions.length > 0) {
        console.error(pc.dim(`Did you mean: ${suggestions.map((hit) => hit.entry.id).join(', ')}`));
      }
      process.exitCode = 1;
      return;
    }

    if (args.json) {
      console.log(JSON.stringify(entry, null, 2));
      return;
    }

    let sections: RenderSection[] | undefined;
    if (args.section) {
      const requested = args.section
        .split(',')
        .map((section) => section.trim())
        .filter(Boolean);
      const unknown = requested.filter((section) => !isRenderSection(section));
      if (unknown.length > 0) {
        console.error(pc.red(`Unknown section(s): ${unknown.join(', ')}`));
        process.exitCode = 1;
        return;
      }
      sections = requested.filter((section) => isRenderSection(section));
    }

    console.log(renderEntryMarkdown(entry, sections));
  },
});
