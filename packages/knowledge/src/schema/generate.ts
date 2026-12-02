import { z } from 'zod';
import { ComponentManifest } from './component';
import { ParityManifest } from './parity';
import { PatternManifest } from './pattern';

export const COMPONENT_SCHEMA_ID = 'https://kavo.dev/schema/component.v1.json';
export const PATTERN_SCHEMA_ID = 'https://kavo.dev/schema/pattern.v1.json';
export const PARITY_SCHEMA_ID = 'https://kavo.dev/schema/parity.v1.json';

export type JsonSchema = Record<string, unknown>;

export function generateComponentSchema(): JsonSchema {
  const schema = z.toJSONSchema(ComponentManifest, {
    target: 'draft-2020-12',
    io: 'input',
  }) as JsonSchema;
  return {
    $id: COMPONENT_SCHEMA_ID,
    title: 'Kavo Component Manifest v1',
    ...schema,
  };
}

export function generatePatternSchema(): JsonSchema {
  const schema = z.toJSONSchema(PatternManifest, {
    target: 'draft-2020-12',
    io: 'input',
  }) as JsonSchema;
  return {
    $id: PATTERN_SCHEMA_ID,
    title: 'Kavo Pattern Manifest v1',
    ...schema,
  };
}

export function generateParitySchema(): JsonSchema {
  const schema = z.toJSONSchema(ParityManifest, {
    target: 'draft-2020-12',
    io: 'input',
  }) as JsonSchema;
  return {
    $id: PARITY_SCHEMA_ID,
    title: 'Kavo Base UI Parity Manifest v1',
    ...schema,
  };
}
