import type { KnowledgeEntry } from './types';

export const RENDER_SECTIONS = [
  'intent',
  'anatomy',
  'api',
  'behavior',
  'states',
  'accessibility',
  'design',
  'guide',
  'examples',
  'verification',
] as const;

export type RenderSection = (typeof RENDER_SECTIONS)[number];

const DEFAULT_SECTIONS: RenderSection[] = [...RENDER_SECTIONS];

function escapeCell(value: string): string {
  return value.replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function table(headers: string[], rows: string[][]): string[] {
  return [
    `| ${headers.map((header) => escapeCell(header)).join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map((cell) => escapeCell(cell)).join(' | ')} |`),
  ];
}

function renderHeader(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  return [
    `# ${manifest.identity.name}`,
    '',
    `- id: \`${entry.id}\``,
    `- kind: \`${entry.kind}\``,
    `- status: **${manifest.status}**`,
    `- version: \`${manifest.version}\``,
    '',
    manifest.identity.summary,
    '',
  ];
}

function renderIntent(entry: KnowledgeEntry): string[] {
  const { intent } = entry.manifest;
  const lines: string[] = ['## Intent', '', '**Use when**', ''];

  for (const use of intent.useWhen) lines.push(`- ${use}`);

  if (intent.avoidWhen.length > 0) {
    lines.push('', '**Avoid when**', '');
    for (const avoid of intent.avoidWhen) lines.push(`- ${avoid}`);
  }

  if (intent.alternatives.length > 0) {
    lines.push('', '**Alternatives**', '');
    for (const alternative of intent.alternatives) {
      const suffix = alternative.available ? '' : ' (planned)';
      lines.push(`- \`${alternative.id}\`${suffix}: ${alternative.reason}`);
    }
  }

  lines.push('');

  return lines;
}

function renderAnatomy(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'component') return [];

  return [
    '## Anatomy',
    '',
    ...table(
      ['Part', 'Required', 'Description'],
      manifest.anatomy.map((part) => [part.name, part.required ? 'yes' : 'no', part.description]),
    ),
    '',
  ];
}

function renderPatternStructure(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'pattern') return [];

  const lines: string[] = [
    '## Structure',
    '',
    ...table(
      ['Part', 'Description'],
      manifest.structure.map((part) => [part.part, part.description]),
    ),
    '',
    '## Constraints',
    '',
  ];

  for (const constraint of manifest.constraints) lines.push(`- ${constraint}`);

  lines.push(
    '',
    '## Requirements',
    '',
    `- components: ${manifest.requirements.components.map((id) => `\`${id}\``).join(', ')}`,
  );

  if (Object.keys(manifest.responsive).length > 0) {
    lines.push('', '## Responsive', '');
    for (const [key, value] of Object.entries(manifest.responsive)) {
      lines.push(`- ${key}: ${value}`);
    }
  }

  lines.push('');

  return lines;
}

function renderApi(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'component') return [];

  const lines: string[] = ['## API', ''];

  if (entry.api.length === 0) {
    lines.push('_No generated API data available._', '');
    return lines;
  }

  for (const component of entry.api) {
    lines.push(`### \`${component.name}\``, '');
    if (component.description) lines.push(component.description, '');

    if (component.props.length === 0) {
      lines.push('_No custom props._', '');
      continue;
    }

    lines.push(
      ...table(
        ['Prop', 'Type', 'Default', 'Required', 'Description'],
        component.props.map((prop) => [
          `\`${prop.name}\``,
          `\`${prop.type}\``,
          prop.defaultValue === null ? '—' : `\`${prop.defaultValue}\``,
          prop.required ? 'yes' : 'no',
          prop.description || '—',
        ]),
      ),
      '',
    );
  }

  return lines;
}

function renderBehavior(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;
  const rules = manifest.kind === 'component' ? manifest.behavior : manifest.behaviors;
  const lines: string[] = ['## Behavior', ''];

  if (rules.length === 0) {
    lines.push('_No behavior rules recorded._', '');
    return lines;
  }

  lines.push(
    ...table(
      ['Rule', 'Requirement', 'Source', 'Configurable', 'Tests'],
      rules.map((rule) => [
        `\`${rule.id}\``,
        `${rule.level}: ${rule.description}`,
        rule.source,
        rule.configurable ? 'yes' : 'no',
        rule.testIds.length > 0 ? rule.testIds.map((id) => `\`${id}\``).join(', ') : '—',
      ]),
    ),
    '',
  );

  return lines;
}

function renderStates(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'component') return [];

  return [
    '## State Matrix',
    '',
    ...table(
      ['Appearance', 'Interaction', 'Data'],
      [
        [
          manifest.states.appearance.join(', ') || '—',
          manifest.states.interaction.join(', ') || '—',
          manifest.states.data.join(', ') || '—',
        ],
      ],
    ),
    '',
  ];
}

function renderAccessibility(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'component') return [];

  const { accessibility } = manifest;
  const lines: string[] = [
    '## Accessibility',
    '',
    `- pattern: \`${accessibility.pattern}\``,
    `- requires accessible name: ${accessibility.requiresAccessibleName ? 'yes' : 'no'}`,
    `- requires description: ${accessibility.requiresDescription ? 'yes' : 'no'}`,
    `- focus management: ${accessibility.focusManagement ? 'yes' : 'no'}`,
    '',
    '**Standards**',
    '',
  ];

  for (const standard of accessibility.standards) {
    lines.push(
      `- ${standard.source.toUpperCase()} — ${standard.title} (${standard.version}, reviewed ${standard.reviewedAt}): ${standard.url}`,
    );
  }

  if (accessibility.keyboard.length > 0) {
    lines.push('', '**Keyboard**', '');
    for (const key of accessibility.keyboard) {
      lines.push(`- \`${key.key}\`: ${key.action}${key.constraint ? ` (${key.constraint})` : ''}`);
    }
  }

  if (accessibility.notes.length > 0) {
    lines.push('', '**Notes**', '');
    for (const note of accessibility.notes) lines.push(`- ${note}`);
  }

  lines.push('');

  return lines;
}

function renderDesign(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;

  if (manifest.kind !== 'component') return [];

  const { design, relationships } = manifest;
  const lines: string[] = [
    '## Design Contract',
    '',
    `- tokens: ${design.tokens.map((token) => `\`${token}\``).join(', ') || '—'}`,
    `- data attributes: ${design.dataAttributes.map((attribute) => `\`${attribute}\``).join(', ') || '—'}`,
  ];

  if (relationships.related.length > 0) {
    lines.push(`- related: ${relationships.related.map((id) => `\`${id}\``).join(', ')}`);
  }

  if (relationships.composedWith.length > 0) {
    lines.push(
      `- composed with: ${relationships.composedWith.map((id) => `\`${id}\``).join(', ')}`,
    );
  }

  lines.push('');

  return lines;
}

function renderGuide(entry: KnowledgeEntry): string[] {
  const heading = entry.kind === 'pattern' ? '## Recipe' : '## Guide';

  if (entry.docs.guide.length === 0) {
    return [heading, '', '_No guide content available._', ''];
  }

  // The entry header already names the subject; drop the guide's own H1.
  const body = entry.docs.guide.replace(/^#\s+.+\n+/u, '');
  return [heading, '', body, ''];
}

function renderExamples(entry: KnowledgeEntry): string[] {
  const lines: string[] = ['## Examples', ''];

  if (entry.docs.examples.length === 0) {
    lines.push('_No examples available._', '');
    return lines;
  }

  for (const example of entry.docs.examples) {
    const language = example.path.endsWith('.ts') ? 'ts' : 'tsx';
    lines.push(`### \`${example.path}\``, '', `\`\`\`${language}`, example.code, '```', '');
  }

  return lines;
}

function renderVerification(entry: KnowledgeEntry): string[] {
  const manifest = entry.manifest;
  const { verification } = manifest;
  const lines: string[] = [
    '## Verification',
    '',
    `- story file: \`${entry.paths.storyFile}\``,
    `- stories: ${verification.stories.map((story) => `\`${story}\``).join(', ')}`,
    `- test files: ${entry.paths.testFiles.map((file) => `\`${file}\``).join(', ') || '—'}`,
    `- axe: ${verification.a11y.axe ? 'yes' : 'no'}`,
    `- visual contract: ${verification.visual ? 'yes' : 'no'}`,
    `- visual reviews: ${verification.visualReview.length > 0 ? verification.visualReview.map((review) => `${review.date} ${review.result}`).join(', ') : '—'}`,
  ];

  if (verification.a11y.manual.length > 0) {
    lines.push('', '**Manual accessibility reviews**', '');
    for (const check of verification.a11y.manual) {
      lines.push(
        `- ${check.date} — ${check.environment} — ${check.reviewer} — **${check.result}**${check.notes ? `: ${check.notes}` : ''}`,
      );
    }
  }

  lines.push('', `Guide: \`${entry.paths.guide}\` (embedded in this bundle)`, '');

  return lines;
}

export function renderEntryMarkdown(
  entry: KnowledgeEntry,
  sections: RenderSection[] = DEFAULT_SECTIONS,
): string {
  const lines: string[] = [...renderHeader(entry)];

  if (sections.includes('intent')) lines.push(...renderIntent(entry));
  if (sections.includes('anatomy')) lines.push(...renderAnatomy(entry));
  if (sections.includes('api')) lines.push(...renderApi(entry));
  if (sections.includes('behavior')) lines.push(...renderBehavior(entry));
  if (sections.includes('states')) lines.push(...renderStates(entry));
  if (sections.includes('accessibility')) lines.push(...renderAccessibility(entry));
  if (sections.includes('design')) lines.push(...renderDesign(entry));
  if (sections.includes('anatomy')) lines.push(...renderPatternStructure(entry));
  if (sections.includes('guide')) lines.push(...renderGuide(entry));
  if (sections.includes('examples')) lines.push(...renderExamples(entry));
  if (sections.includes('verification')) lines.push(...renderVerification(entry));

  return lines.join('\n');
}
