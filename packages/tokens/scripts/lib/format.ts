import { cssVarFor, flattenTokens } from './flatten';
import { createLookup, resolveTokens, type ResolvedToken } from './resolve';

export interface TokenSources {
  primitive: Record<string, unknown>;
  semantic: Record<string, unknown>;
  dark: Record<string, unknown>;
  component: Record<string, unknown>;
  version?: string;
}

export type TokenLayer = 'primitive' | 'semantic' | 'component';

export interface TokenDefinition {
  type: string;
  cssVar: string;
  value: string;
  darkValue?: string;
  layer: TokenLayer;
  description?: string;
}

export type TokenRecord = Record<string, TokenDefinition>;

export interface TokenArtifacts {
  tokenCount: number;
  tokensCss: string;
  lightCss: string;
  darkCss: string;
  tailwindCss: string;
  tokensJson: string;
  indexJs: string;
  indexDts: string;
  records: TokenRecord;
}

interface ResolvedTokenSet {
  primitive: ResolvedToken[];
  semantic: ResolvedToken[];
  dark: ResolvedToken[];
  component: ResolvedToken[];
}

export function formatCssValue(type: string, value: unknown): string {
  switch (type) {
    case 'color':
    case 'dimension':
    case 'duration':
    case 'fontWeight':
    case 'number':
      if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
      }
      throw new Error(`Expected a scalar for token type "${type}", received ${typeof value}.`);
    case 'fontFamily':
      if (typeof value === 'string') return value;
      if (Array.isArray(value) && value.every((item) => typeof item === 'string')) {
        return value.join(', ');
      }
      throw new Error(`Expected a font family string or array, received ${typeof value}.`);
    case 'cubicBezier':
      if (
        Array.isArray(value) &&
        value.length === 4 &&
        value.every((item) => typeof item === 'number')
      ) {
        return `cubic-bezier(${value.join(', ')})`;
      }
      throw new Error('Expected a cubicBezier array of four numbers.');
    case 'shadow':
      return formatShadow(value);
    default:
      if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
      }
      throw new Error(`Unsupported token type "${type}".`);
  }
}

function formatShadow(value: unknown): string {
  const shadows = Array.isArray(value) ? value : [value];
  return shadows
    .map((shadow) => {
      if (typeof shadow !== 'object' || shadow === null) {
        throw new Error('Expected a shadow object or array of shadow objects.');
      }
      const record = shadow as Record<string, unknown>;
      const { color, offsetX, offsetY, blur, spread } = record;
      for (const field of [color, offsetX, offsetY, blur, spread]) {
        if (typeof field !== 'string' && typeof field !== 'number') {
          throw new TypeError('Shadow fields must be strings or numbers.');
        }
      }
      return `${String(offsetX)} ${String(offsetY)} ${String(blur)} ${String(spread)} ${String(color)}`;
    })
    .join(', ');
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
    themeValues?: Map<string, string>,
  ): void => {
    for (const token of tokens) {
      if (records[token.path]) {
        throw new Error(`Duplicate token path "${token.path}" in layer "${layer}".`);
      }
      const definition: TokenDefinition = {
        type: token.type,
        cssVar: cssVarFor(token.path),
        value: formatCssValue(token.type, token.resolved),
        layer,
      };
      if (token.description) definition.description = token.description;
      const darkValue = themeValues?.get(token.path);
      if (darkValue) definition.darkValue = darkValue;
      records[token.path] = definition;
    }
  };

  const darkByPath = new Map(
    resolved.dark.map((token) => [token.path, formatCssValue(token.type, token.resolved)]),
  );

  add(resolved.primitive, 'primitive');
  add(resolved.semantic, 'semantic', darkByPath);
  add(resolved.component, 'component');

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
    .map(([, record]) => ({ cssVar: record.cssVar, value: record.value }));
}

function darkEntries(records: TokenRecord): Array<{ cssVar: string; value: string }> {
  return Object.entries(records)
    .filter(([, record]) => record.layer === 'semantic')
    .map(([, record]) => ({ cssVar: record.cssVar, value: record.darkValue ?? record.value }));
}

export function buildArtifacts(sources: TokenSources): TokenArtifacts {
  const records = buildTokenRecords(sources);
  const primitiveEntries = layerEntries(records, 'primitive');
  const semanticEntries = layerEntries(records, 'semantic');
  const componentEntries = layerEntries(records, 'component');

  const rootEntries = [...primitiveEntries, ...semanticEntries, ...componentEntries];
  const dark = darkEntries(records);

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
    indent(renderBlock("[data-kavo-theme='light']", semanticEntries), '  '),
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

  const indexDts = `// Generated by @kavo-ui/tokens. Do not edit.\nexport type TokenLayer = 'primitive' | 'semantic' | 'component';\n\nexport interface TokenDefinition {\n  type: string;\n  cssVar: string;\n  value: string;\n  darkValue?: string;\n  layer: TokenLayer;\n  description?: string;\n}\n\nexport type TokenName = ${tokenNameUnion};\n\nexport declare const tokens: Record<TokenName, TokenDefinition>;\nexport declare const tokenNames: readonly TokenName[];\n`;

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

function renderTailwind(records: TokenRecord): string {
  const colorMap: Array<[string, string]> = [
    ['canvas', 'color.canvas'],
    ['surface', 'color.surface'],
    ['surface-raised', 'color.surface-raised'],
    ['surface-sunken', 'color.surface-sunken'],
    ['surface-overlay', 'color.surface-overlay'],
    ['foreground', 'color.text-primary'],
    ['muted-foreground', 'color.text-muted'],
    ['border', 'color.border-default'],
    ['border-subtle', 'color.border-subtle'],
    ['border-control', 'color.border-control'],
    ['border-strong', 'color.border-strong'],
    ['primary', 'color.action-primary'],
    ['primary-hover', 'color.action-primary-hover'],
    ['primary-foreground', 'color.text-on-action'],
    ['ring', 'color.focus-ring'],
    ['link', 'color.link'],
    ['danger', 'color.danger'],
    ['danger-foreground', 'color.text-on-action'],
    ['success', 'color.success'],
    ['warning', 'color.warning'],
  ];

  const lines: string[] = ['@theme inline {'];
  for (const [name, path] of colorMap) {
    const record = records[path];
    if (record) lines.push(`  --color-${name}: var(${record.cssVar});`);
  }

  const radiusMap: Array<[string, string]> = [
    ['control', 'radius.md'],
    ['dialog', 'dialog.radius'],
  ];
  for (const [name, path] of radiusMap) {
    const record = records[path];
    if (record) lines.push(`  --radius-${name}: var(${record.cssVar});`);
  }

  const fontMap: Array<[string, string]> = [
    ['sans', 'font.family.sans'],
    ['mono', 'font.family.mono'],
  ];
  for (const [name, path] of fontMap) {
    const record = records[path];
    if (record) lines.push(`  --font-${name}: var(${record.cssVar});`);
  }

  const shadow = records['shadow.overlay'];
  if (shadow) lines.push(`  --shadow-overlay: var(${shadow.cssVar});`);

  lines.push('}', '');
  return lines.join('\n');
}
