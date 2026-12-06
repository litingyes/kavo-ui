import { cssVarFor, flattenTokens } from './flatten';
import { createLookup, resolveTokens, type ResolvedToken } from './resolve';
import { renderTailwind } from './tailwind';
import {
  TOKEN_LAYERS,
  type TokenArtifacts,
  type TokenDefinition,
  type TokenLayer,
  type TokenRecord,
  type TokenSources,
} from './types';
import { formatCssValue } from './value';

interface ResolvedTokenSet {
  primitive: ResolvedToken[];
  semantic: ResolvedToken[];
  dark: ResolvedToken[];
  component: ResolvedToken[];
}

interface ThemeValue {
  value: string;
  reference?: string;
}

function resolveSourceSet(sources: TokenSources): ResolvedTokenSet {
  const primitive = flattenTokens(sources.primitive);
  const semantic = flattenTokens(sources.semantic);
  const dark = flattenTokens(sources.dark);
  const component = flattenTokens(sources.component);

  const primitiveLookup = createLookup(primitive);
  const semanticLookup = createLookup([...primitive, ...semantic]);
  const darkLookup = createLookup([...primitive, ...semantic, ...dark]);
  const componentLookup = createLookup([...primitive, ...semantic, ...component]);

  return {
    primitive: resolveTokens(primitive, primitiveLookup),
    semantic: resolveTokens(semantic, semanticLookup),
    dark: resolveTokens(dark, darkLookup),
    component: resolveTokens(component, componentLookup),
  };
}

export function buildTokenRecords(sources: TokenSources): TokenRecord {
  const resolved = resolveSourceSet(sources);
  const records: TokenRecord = {};

  const add = (
    tokens: ResolvedToken[],
    layer: TokenLayer,
    themeValues?: Map<string, ThemeValue>,
  ): void => {
    for (const token of tokens) {
      if (records[token.path]) {
        throw new Error(`Duplicate token path "${token.path}" in layer "${layer}".`);
      }
      const definition: TokenDefinition = {
        type: token.type,
        cssVar: cssVarFor(token.path),
        value: formatCssValue(token.type, token.resolved, token.path),
        layer,
      };
      if (token.description) definition.description = token.description;
      if (token.reference) definition.reference = token.reference;
      if (token.tailwind) definition.tailwind = token.tailwind;
      const dark = themeValues?.get(token.path);
      if (dark) {
        definition.darkValue = dark.value;
        if (dark.reference) definition.darkReference = dark.reference;
      }
      records[token.path] = definition;
    }
  };

  const darkByPath = new Map<string, ThemeValue>(
    resolved.dark.map((token) => [
      token.path,
      {
        value: formatCssValue(token.type, token.resolved, token.path),
        ...(token.reference ? { reference: token.reference } : {}),
      },
    ]),
  );

  add(resolved.primitive, 'primitive');
  add(resolved.semantic, 'semantic', darkByPath);
  add(resolved.component, 'component');

  for (const token of resolved.dark) {
    if (token.tailwind) {
      throw new Error(
        `Token "${token.path}" exposes Tailwind from the dark theme; annotate it in semantic.tokens.json.`,
      );
    }
  }

  const tailwindNames = new Set<string>();
  for (const [path, record] of Object.entries(records)) {
    for (const reference of [record.reference, record.darkReference]) {
      if (reference && !records[reference]) {
        throw new Error(`Token "${path}" references "${reference}", which is not emitted.`);
      }
    }
    for (const name of record.tailwind ?? []) {
      if (tailwindNames.has(name)) {
        throw new Error(`Token "${path}" exposes the duplicate Tailwind variable "${name}".`);
      }
      tailwindNames.add(name);
    }
  }

  const sorted: TokenRecord = {};
  for (const path of Object.keys(records).toSorted()) {
    const record = records[path];
    if (record) sorted[path] = record;
  }
  return sorted;
}

function indent(text: string, prefix: string): string {
  return text
    .split('\n')
    .map((line) => (line.length > 0 ? `${prefix}${line}` : line))
    .join('\n');
}

function renderBlock(selector: string, entries: Array<{ cssVar: string; value: string }>): string {
  const lines = [`${selector} {`];
  for (const entry of entries) {
    lines.push(`  ${entry.cssVar}: ${entry.value};`);
  }
  lines.push('}');
  return lines.join('\n');
}

function layerEntries(
  records: TokenRecord,
  layer: TokenLayer,
): Array<{ cssVar: string; value: string }> {
  return Object.entries(records)
    .filter(([, record]) => record.layer === layer)
    .map(([, record]) => ({ cssVar: record.cssVar, value: cssValue(record) }));
}

/**
 * Component tokens that alias another token must be re-declared inside a theme scope,
 * otherwise a subtree theme inherits the value computed at `:root`.
 */
function referenceEntries(
  records: TokenRecord,
  layer: TokenLayer,
): Array<{ cssVar: string; value: string }> {
  return Object.entries(records)
    .filter(([, record]) => record.layer === layer && record.reference !== undefined)
    .map(([, record]) => ({ cssVar: record.cssVar, value: cssValue(record) }));
}

function darkEntries(records: TokenRecord): Array<{ cssVar: string; value: string }> {
  const semantic = Object.entries(records)
    .filter(([, record]) => record.layer === 'semantic')
    .map(([, record]) => ({ cssVar: record.cssVar, value: cssDarkValue(record) }));
  return [...semantic, ...referenceEntries(records, 'component')];
}

/** CSS output follows aliases so runtime overrides compose; the record keeps the resolved value. */
function cssValue(record: TokenDefinition): string {
  return record.reference ? `var(${cssVarFor(record.reference)})` : record.value;
}

function cssDarkValue(record: TokenDefinition): string {
  if (record.darkReference) return `var(${cssVarFor(record.darkReference)})`;
  return record.darkValue ?? cssValue(record);
}

export function buildArtifacts(sources: TokenSources): TokenArtifacts {
  const records = buildTokenRecords(sources);
  const primitiveEntries = layerEntries(records, 'primitive');
  const semanticEntries = layerEntries(records, 'semantic');
  const componentEntries = layerEntries(records, 'component');

  const rootEntries = [...primitiveEntries, ...semanticEntries, ...componentEntries];
  const dark = darkEntries(records);
  const themedEntries = [...semanticEntries, ...referenceEntries(records, 'component')];

  const tokensCss = [
    '@layer kavo.tokens {',
    indent(renderBlock(':root', rootEntries), '  '),
    '',
    indent(renderBlock("[data-kavo-theme='dark']", dark), '  '),
    '}',
    '',
  ].join('\n');

  const lightCss = [
    '@layer kavo.tokens {',
    indent(renderBlock("[data-kavo-theme='light']", themedEntries), '  '),
    '}',
    '',
  ].join('\n');

  const darkCss = [
    '@layer kavo.tokens {',
    indent(renderBlock("[data-kavo-theme='dark']", dark), '  '),
    '}',
    '',
  ].join('\n');

  const tailwindCss = renderTailwind(records);
  const version = sources.version ?? '0.1.0';
  const tokenCount = Object.keys(records).length;

  const tokensJson = `${JSON.stringify(
    {
      version,
      generatedBy: '@kavo-ui/tokens',
      themes: ['light', 'dark'],
      tokens: records,
    },
    null,
    2,
  )}\n`;

  const indexJs = `// Generated by @kavo-ui/tokens. Do not edit.\nexport const tokens = ${JSON.stringify(
    records,
    null,
    2,
  )};\n\nexport const tokenNames = Object.keys(tokens);\n`;

  const tokenNameUnion =
    Object.keys(records)
      .map((path) => `'${path}'`)
      .join(' | ') || 'never';

  const layerUnion = TOKEN_LAYERS.map((layer) => `'${layer}'`).join(' | ');

  const indexDts = `// Generated by @kavo-ui/tokens. Do not edit.\nexport type TokenLayer = ${layerUnion};\n\nexport interface TokenDefinition {\n  type: string;\n  cssVar: string;\n  value: string;\n  darkValue?: string;\n  layer: TokenLayer;\n  description?: string;\n  reference?: string;\n  darkReference?: string;\n  tailwind?: string[];\n}\n\nexport type TokenName = ${tokenNameUnion};\n\nexport declare const tokens: Record<TokenName, TokenDefinition>;\nexport declare const tokenNames: readonly TokenName[];\n`;

  return {
    tokenCount,
    tokensCss,
    lightCss,
    darkCss,
    tailwindCss,
    tokensJson,
    indexJs,
    indexDts,
    records,
  };
}
