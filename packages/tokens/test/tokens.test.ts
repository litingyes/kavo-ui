import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildArtifacts, buildTokenRecords, formatCssValue } from '../scripts/lib/format';
import { cssVarFor, flattenTokens } from '../scripts/lib/flatten';
import { loadTokenSources } from '../scripts/lib/load';
import { createLookup, resolveTokens } from '../scripts/lib/resolve';

const tokenDirectory = fileURLToPath(new URL('../tokens', import.meta.url));
const sources = loadTokenSources(tokenDirectory);

describe('DTCG flattening', () => {
  it('flattens every source file with a type and a css variable', () => {
    const all = [
      ...flattenTokens(sources.primitive),
      ...flattenTokens(sources.semantic),
      ...flattenTokens(sources.dark),
      ...flattenTokens(sources.component),
    ];

    expect(all.length).toBeGreaterThan(100);
    for (const token of all) {
      expect(token.type, token.path).toBeTruthy();
      expect(token.path, token.path).not.toMatch(/^\$/u);
    }
  });

  it('creates stable css variable names', () => {
    expect(cssVarFor('color.text-primary')).toBe('--kavo-color-text-primary');
    expect(cssVarFor('font.line-height.base')).toBe('--kavo-font-line-height-base');
    expect(cssVarFor('dialog.width.md')).toBe('--kavo-dialog-width-md');
  });

  it('formats composite values', () => {
    expect(formatCssValue('cubicBezier', [0.2, 0, 0, 1])).toBe('cubic-bezier(0.2, 0, 0, 1)');
    expect(
      formatCssValue('shadow', {
        color: 'oklch(0 0 0 / 0.1)',
        offsetX: '0',
        offsetY: '1px',
        blur: '2px',
        spread: '0',
      }),
    ).toBe('0 1px 2px 0 oklch(0 0 0 / 0.1)');
  });
});

describe('alias resolution', () => {
  it('resolves semantic aliases to primitive values', () => {
    const records = buildTokenRecords(sources);
    expect(records['color.canvas']?.value).toMatch(/^oklch\(/u);
    expect(records['color.canvas']?.darkValue).toMatch(/^oklch\(/u);
    expect(records['color.text-primary']?.value).toMatch(/^oklch\(/u);
    expect(records['button.radius']?.value).toBe(records['radius.md']?.value);
  });

  it('detects circular references', () => {
    const tokens = flattenTokens({
      a: { $type: 'color', $value: '{b}' },
      b: { $type: 'color', $value: '{a}' },
    });
    expect(() => resolveTokens(tokens, createLookup(tokens))).toThrow(/Circular token reference/u);
  });

  it('detects missing references', () => {
    const tokens = flattenTokens({
      a: { $type: 'color', $value: '{color.missing}' },
    });
    expect(() => resolveTokens(tokens, createLookup(tokens))).toThrow(/Unknown token reference/u);
  });

  it('detects tokens without a type', () => {
    expect(() => flattenTokens({ a: { $value: '#fff' } })).toThrow(/missing a \$type/u);
  });
});

describe('themes', () => {
  it('defines a dark value for every semantic color token', () => {
    const semanticColors = flattenTokens(sources.semantic).filter(
      (token) => token.type === 'color',
    );
    const darkPaths = new Set(flattenTokens(sources.dark).map((token) => token.path));

    expect(semanticColors.length).toBeGreaterThan(20);
    for (const token of semanticColors) {
      expect(darkPaths.has(token.path), token.path).toBe(true);
    }
  });

  it('does not introduce unknown dark paths', () => {
    const semanticPaths = new Set(flattenTokens(sources.semantic).map((token) => token.path));
    for (const token of flattenTokens(sources.dark)) {
      expect(semanticPaths.has(token.path), token.path).toBe(true);
    }
  });
});

describe('artifact generation', () => {
  const artifacts = buildArtifacts(sources);

  it('writes layered tokens css with light defaults and dark overrides', () => {
    expect(artifacts.tokensCss).toContain('@layer kavo.tokens');
    expect(artifacts.tokensCss).toContain(':root {');
    expect(artifacts.tokensCss).toContain("[data-kavo-theme='dark']");
    expect(artifacts.tokensCss).toContain('--kavo-color-canvas:');
    expect(artifacts.tokensCss).toContain('--kavo-button-height-md:');
    expect(artifacts.tokensCss).not.toContain('undefined');
  });

  it('writes separate theme files', () => {
    expect(artifacts.lightCss).toContain("[data-kavo-theme='light']");
    expect(artifacts.darkCss).toContain("[data-kavo-theme='dark']");
  });

  it('writes a tailwind v4 theme adapter', () => {
    expect(artifacts.tailwindCss).toContain('@theme inline');
    expect(artifacts.tailwindCss).toContain('--color-canvas: var(--kavo-color-canvas);');
    expect(artifacts.tailwindCss).toContain('--font-sans: var(--kavo-font-family-sans);');
  });

  it('writes typed index artifacts', () => {
    expect(artifacts.indexJs).toContain('export const tokens');
    expect(artifacts.indexDts).toContain('export type TokenName = ');
    expect(artifacts.indexDts).toContain("'color.canvas'");
    expect(artifacts.tokenCount).toBe(Object.keys(artifacts.records).length);
  });
});
