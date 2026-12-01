import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ComponentManifest } from '../src/schema/component';
import { PatternManifest } from '../src/schema/pattern';
import { generateComponentSchema, generatePatternSchema } from '../src/schema/generate';

const schemaDirectory = fileURLToPath(new URL('../schema/', import.meta.url));

const componentFixture = {
  $schema: '../../schema/component.schema.json',
  id: 'button',
  kind: 'component',
  version: '0.1.0',
  status: 'beta',
  identity: {
    name: 'Button',
    category: 'action',
    summary: 'Triggers an action.',
  },
  intent: {
    useWhen: ['Submitting a form'],
  },
  implementation: {
    package: '@kavo-ui/react',
    export: 'Button',
    source: 'packages/react/src/components/button/button.tsx',
  },
  anatomy: [{ name: 'Root', required: true, description: 'The native button.' }],
  behavior: [
    {
      id: 'button.keyboard-activation',
      description: 'Enter and Space activate the button.',
      source: 'html',
      level: 'must',
      testIds: ['button.keyboard-activation'],
    },
  ],
  states: { appearance: ['primary'], interaction: ['default'], data: [] },
  accessibility: {
    pattern: 'button',
    standards: [
      {
        source: 'html',
        title: 'HTML button element',
        url: 'https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element',
        version: 'living',
        reviewedAt: '2026-11-30',
      },
    ],
    requiresAccessibleName: true,
    focusManagement: true,
  },
  design: { tokens: ['color.action-primary'], dataAttributes: ['data-disabled'] },
  documentation: { guide: './guide.mdx' },
  verification: {
    storyFile: './button.stories.tsx',
    stories: ['Primary'],
    a11y: { axe: true },
  },
};

const patternFixture = {
  $schema: '../../schema/pattern.schema.json',
  id: 'confirmation',
  kind: 'pattern',
  version: '0.1.0',
  status: 'experimental',
  identity: {
    name: 'Confirmation',
    summary: 'Ask for explicit confirmation before a destructive action.',
  },
  intent: { useWhen: ['Deleting a project'] },
  requirements: { components: ['dialog', 'button'] },
  structure: [{ part: 'Dialog', description: 'A modal confirmation surface.' }],
  responsive: { desktop: 'Centered dialog', mobile: 'Full-width dialog' },
  constraints: ['Cancel is always available.'],
  documentation: { guide: './guide.mdx' },
  verification: {
    storyFile: './confirmation.stories.tsx',
    stories: ['Default'],
    a11y: { axe: true },
  },
};

function compile(schema: Record<string, unknown>) {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  return ajv.compile(schema);
}

describe('component schema', () => {
  it('accepts a valid manifest and fills defaults', () => {
    const parsed = ComponentManifest.parse(componentFixture);
    expect(parsed.identity.tags).toEqual([]);
    expect(parsed.intent.avoidWhen).toEqual([]);
    expect(parsed.verification.testFiles).toEqual([]);
    expect(parsed.verification.a11y.manual).toEqual([]);
    expect(parsed.relationships.related).toEqual([]);
  });

  it('rejects invalid manifests', () => {
    expect(ComponentManifest.safeParse({ ...componentFixture, status: 'done' }).success).toBe(
      false,
    );
    expect(
      ComponentManifest.safeParse({
        ...componentFixture,
        verification: { ...componentFixture.verification, storyFile: undefined },
      }).success,
    ).toBe(false);
    expect(ComponentManifest.safeParse({ ...componentFixture, extra: true }).success).toBe(false);
  });

  it('generates a draft 2020-12 JSON Schema that validates the fixture', () => {
    const schema = generateComponentSchema();
    expect(schema.$schema).toBe('https://json-schema.org/draft/2020-12/schema');
    expect(schema.$id).toBe('https://kavo.dev/schema/component.v1.json');

    const validate = compile(schema);
    expect(validate(componentFixture)).toBe(true);
    expect(validate({ ...componentFixture, kind: 'pattern' })).toBe(false);
  });

  it('matches the committed schema file', () => {
    const committed = JSON.parse(
      readFileSync(`${schemaDirectory}/component.schema.json`, 'utf8'),
    ) as Record<string, unknown>;
    expect(committed).toEqual(generateComponentSchema());
  });
});

describe('pattern schema', () => {
  it('accepts a valid manifest and fills defaults', () => {
    const parsed = PatternManifest.parse(patternFixture);
    expect(parsed.identity.tags).toEqual([]);
    expect(parsed.behaviors).toEqual([]);
    expect(parsed.constraints).toHaveLength(1);
  });

  it('rejects invalid manifests', () => {
    expect(
      PatternManifest.safeParse({
        ...patternFixture,
        requirements: { components: [] },
      }).success,
    ).toBe(false);
    expect(PatternManifest.safeParse({ ...patternFixture, kind: 'component' }).success).toBe(false);
  });

  it('generates a draft 2020-12 JSON Schema that validates the fixture', () => {
    const schema = generatePatternSchema();
    expect(schema.$id).toBe('https://kavo.dev/schema/pattern.v1.json');

    const validate = compile(schema);
    expect(validate(patternFixture)).toBe(true);
    expect(validate({ ...patternFixture, structure: [] })).toBe(false);
  });

  it('matches the committed schema file', () => {
    const committed = JSON.parse(
      readFileSync(`${schemaDirectory}/pattern.schema.json`, 'utf8'),
    ) as Record<string, unknown>;
    expect(committed).toEqual(generatePatternSchema());
  });
});
