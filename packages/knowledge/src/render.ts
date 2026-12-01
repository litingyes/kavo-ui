import type { KnowledgeEntry } from './types';

export type RenderSection =
  | 'intent'
  | 'anatomy'
  | 'api'
  | 'behavior'
  | 'states'
  | 'accessibility'
  | 'design'
  | 'verification';

function escapeCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function table(headers: string[], rows: string[][]): string[] {
  return [
    `| ${headers.map(escapeCell).join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(escapeCell).join(' | ')} |`),
  ];
}

export function renderEntryMarkdown(
  entry: KnowledgeEntry,
  sections: RenderSection[] = [
    'intent',
    'anatomy',
    'api',
    'behavior',
    'states',
    'accessibility',
    'design',
    'verification',
  ],
): string {
  const manifest = entry.manifest;
  const lines: string[] = [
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

  if (sections.includes('intent')) {
    lines.push('## Intent', '', '**Use when**', '');
    for (const use of manifest.intent.useWhen) lines.push(`- ${use}`);
    if (manifest.intent.avoidWhen.length > 0) {
      lines.push('', '**Avoid when**', '');
      for (const avoid of manifest.intent.avoidWhen) lines.push(`- ${avoid}`);
    }
    if (manifest.intent.alternatives.length > 0) {
      lines.push('', '**Alternatives**', '');
      for (const alternative of manifest.intent.alternatives) {
        const suffix = alternative.available === false ? ' (planned)' : '';
        lines.push(`- \`${alternative.id}\`${suffix}: ${alternative.reason}`);
      }
    }
    lines.push('');
  }

  if (manifest.kind === 'component' && sections.includes('anatomy')) {
    lines.push('## Anatomy', '');
    lines.push(
      ...table(
        ['Part', 'Required', 'Description'],
        manifest.anatomy.map((part) => [part.name, part.required ? 'yes' : 'no', part.description]),
      ),
    );
    lines.push('');
  }

  if (manifest.kind === 'component' && sections.includes('api')) {
    lines.push('## API', '');
    if (entry.api.length === 0) {
      lines.push('_No generated API data available._', '');
    } else {
      for (const component of entry.api) {
        lines.push(`### \`${component.name}\``, '');
        if (component.description) lines.push(component.description, '');
        if (component.props.length === 0) {
          lines.push('_No custom props._', '');
        } else {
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
          );
          lines.push('');
        }
      }
    }
  }

  if (sections.includes('behavior')) {
    const rules = manifest.kind === 'component' ? manifest.behavior : manifest.behaviors;
    lines.push('## Behavior', '');
    if (rules.length === 0) {
      lines.push('_No behavior rules recorded._', '');
    } else {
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
      );
      lines.push('');
    }
  }

  if (manifest.kind === 'component' && sections.includes('states')) {
    lines.push('## State Matrix', '');
    lines.push(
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
    );
    lines.push('');
  }

  if (manifest.kind === 'component' && sections.includes('accessibility')) {
    lines.push('## Accessibility', '');
    lines.push(`- pattern: \`${manifest.accessibility.pattern}\``);
    lines.push(
      `- requires accessible name: ${manifest.accessibility.requiresAccessibleName ? 'yes' : 'no'}`,
    );
    lines.push(
      `- requires description: ${manifest.accessibility.requiresDescription ? 'yes' : 'no'}`,
    );
    lines.push(`- focus management: ${manifest.accessibility.focusManagement ? 'yes' : 'no'}`);
    lines.push('');
    lines.push('**Standards**', '');
    for (const standard of manifest.accessibility.standards) {
      lines.push(
        `- ${standard.source.toUpperCase()} — ${standard.title} (${standard.version}, reviewed ${standard.reviewedAt}): ${standard.url}`,
      );
    }
    if (manifest.accessibility.keyboard.length > 0) {
      lines.push('', '**Keyboard**', '');
      for (const key of manifest.accessibility.keyboard) {
        lines.push(
          `- \`${key.key}\`: ${key.action}${key.constraint ? ` (${key.constraint})` : ''}`,
        );
      }
    }
    if (manifest.accessibility.notes.length > 0) {
      lines.push('', '**Notes**', '');
      for (const note of manifest.accessibility.notes) lines.push(`- ${note}`);
    }
    lines.push('');
  }

  if (manifest.kind === 'component' && sections.includes('design')) {
    lines.push('## Design Contract', '');
    lines.push(
      `- tokens: ${manifest.design.tokens.map((token) => `\`${token}\``).join(', ') || '—'}`,
    );
    lines.push(
      `- data attributes: ${manifest.design.dataAttributes.map((attribute) => `\`${attribute}\``).join(', ') || '—'}`,
    );
    if (manifest.relationships.related.length > 0) {
      lines.push(
        `- related: ${manifest.relationships.related.map((id) => `\`${id}\``).join(', ')}`,
      );
    }
    if (manifest.relationships.composedWith.length > 0) {
      lines.push(
        `- composed with: ${manifest.relationships.composedWith.map((id) => `\`${id}\``).join(', ')}`,
      );
    }
    lines.push('');
  }

  if (manifest.kind === 'pattern' && sections.includes('anatomy')) {
    lines.push('## Structure', '');
    lines.push(
      ...table(
        ['Part', 'Description'],
        manifest.structure.map((part) => [part.part, part.description]),
      ),
    );
    lines.push('', '## Constraints', '');
    for (const constraint of manifest.constraints) lines.push(`- ${constraint}`);
    lines.push('', '## Requirements', '');
    lines.push(
      `- components: ${manifest.requirements.components.map((id) => `\`${id}\``).join(', ')}`,
    );
    if (Object.keys(manifest.responsive).length > 0) {
      lines.push('', '## Responsive', '');
      for (const [key, value] of Object.entries(manifest.responsive)) {
        lines.push(`- ${key}: ${value}`);
      }
    }
    lines.push('');
  }

  if (sections.includes('verification')) {
    lines.push('## Verification', '');
    lines.push(`- story file: \`${entry.paths.storyFile}\``);
    lines.push(
      `- stories: ${manifest.verification.stories.map((story) => `\`${story}\``).join(', ')}`,
    );
    lines.push(
      `- test files: ${entry.paths.testFiles.map((file) => `\`${file}\``).join(', ') || '—'}`,
    );
    lines.push(`- axe: ${manifest.verification.a11y.axe ? 'yes' : 'no'}`);
    lines.push(`- visual: ${manifest.verification.visual ? 'yes' : 'no'}`);
    if (manifest.verification.a11y.manual.length > 0) {
      lines.push('', '**Manual accessibility reviews**', '');
      for (const check of manifest.verification.a11y.manual) {
        lines.push(
          `- ${check.date} — ${check.environment} — ${check.reviewer} — **${check.result}**${check.notes ? `: ${check.notes}` : ''}`,
        );
      }
    }
    lines.push('', `Guide: \`${entry.paths.guide}\``, '');
  }

  return lines.join('\n');
}
