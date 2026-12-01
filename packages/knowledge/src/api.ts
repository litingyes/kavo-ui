import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { withCustomConfig } from 'react-docgen-typescript';
import type { ComponentDoc, PropItem } from 'react-docgen-typescript';
import { REPOSITORY_ROOT } from './load';
import type { ApiComponent, ApiProp } from './types';

type Parser = ReturnType<typeof withCustomConfig>;

let parser: Parser | null = null;

function getParser(): Parser {
  parser ??= withCustomConfig(join(REPOSITORY_ROOT, 'tsconfig.json'), {
    shouldExtractLiteralValuesFromEnum: true,
    shouldRemoveUndefinedFromOptional: true,
    propFilter: (prop: PropItem) => !prop.parent || !/node_modules/u.test(prop.parent.fileName),
  });
  return parser;
}

function toProp(prop: PropItem): ApiProp {
  const rawType = prop.type;
  const type = rawType?.name === 'enum' && rawType.raw ? rawType.raw : (rawType?.name ?? 'unknown');
  const defaultValue = prop.defaultValue?.value;
  return {
    name: prop.name,
    type,
    required: prop.required,
    defaultValue: defaultValue === undefined || defaultValue === null ? null : String(defaultValue),
    description: prop.description ?? '',
  };
}

function toApiComponent(doc: ComponentDoc): ApiComponent {
  return {
    name: doc.displayName || '(anonymous)',
    description: doc.description ?? '',
    props: Object.values(doc.props)
      .map((prop) => toProp(prop))
      .toSorted((a, b) => a.name.localeCompare(b.name)),
  };
}

/**
 * Extract prop metadata from a source file with the TypeScript compiler.
 * The manifest never stores API definitions, so docs and agents cannot drift
 * from the implementation.
 */
export function extractApi(source: string): ApiComponent[] {
  const absoluteSource = join(REPOSITORY_ROOT, source);
  if (!existsSync(absoluteSource)) {
    throw new Error(`Cannot extract API: source file does not exist: ${source}`);
  }

  try {
    const docs = getParser().parse(absoluteSource);
    return docs
      .map((doc) => toApiComponent(doc))
      .filter((doc) => doc.props.length > 0 || doc.name !== '(anonymous)')
      .toSorted((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Failed to extract API from ${source}: ${message}`, { cause: error });
  }
}
