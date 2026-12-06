import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildArtifacts, buildTokenRecords, type TokenSources } from '../scripts/lib/format';
import { loadTokenSources } from '../scripts/lib/load';
import { referencePath } from '../scripts/lib/resolve';

const tokenDirectory = fileURLToPath(new URL('../tokens', import.meta.url));
const sources = loadTokenSources(tokenDirectory);

function emptySources(parts: Partial<TokenSources> = {}): TokenSources {
  return { primitive: {}, semantic: {}, dark: {}, component: {}, ...parts };
}

describe('reference resolution', () => {
  it('exposes the direct alias target', () => {
    expect(referencePath('{color.neutral.50}')).toBe('color.neutral.50');
    expect(referencePath('oklch(1 0 0)')).toBeUndefined();
    expect(referencePath('{a} tail')).toBeUndefined();
    expect(referencePath(1)).toBeUndefined();
  });

  it('refuses to resolve a light token against the dark theme', () => {
    expect(() =>
      buildTokenRecords(
        emptySources({
          semantic: { color: { $type: 'color', canvas: { $value: '{color.dark-only}' } } },
          dark: { color: { $type: 'color', 'dark-only': { $value: 'oklch(0 0 0)' } } },
        }),
      ),
    ).toThrow(/Unknown token reference "color.dark-only"/u);
  });
});

describe('reference output', () => {
  const artifacts = buildArtifacts(sources);

  it('emits var() references for pure aliases', () => {
    expect(artifacts.tokensCss).toContain('--kavo-color-canvas: var(--kavo-color-neutral-50);');
    expect(artifacts.tokensCss).toContain('--kavo-button-radius: var(--kavo-radius-md);');
    expect(artifacts.lightCss).toContain('--kavo-color-canvas: var(--kavo-color-neutral-50);');
    expect(artifacts.darkCss).toContain('--kavo-color-text-primary: var(--kavo-color-neutral-75);');
  });

  it('keeps resolved values and records the reference metadata', () => {
    expect(artifacts.records['color.canvas']?.value).toMatch(/^oklch\(/u);
    expect(artifacts.records['color.canvas']?.reference).toBe('color.neutral.50');
    expect(artifacts.records['color.canvas']?.darkReference).toBe('color.neutral.950');
    expect(artifacts.records['color.scrim']?.reference).toBeUndefined();
    expect(artifacts.records['button.radius']?.reference).toBe('radius.md');
  });

  it('declares every referenced variable', () => {
    const declared = new Set(
      [...artifacts.tokensCss.matchAll(/--kavo-[a-z0-9-]+(?=:)/gu)].map((match) => match[0]),
    );

    for (const css of [
      artifacts.tokensCss,
      artifacts.lightCss,
      artifacts.darkCss,
      artifacts.tailwindCss,
    ]) {
      for (const match of css.matchAll(/var\((--kavo-[a-z0-9-]+)\)/gu)) {
        const name = match[0].slice(4, -1);
        expect(declared.has(name), name).toBe(true);
      }
    }
  });

  it('re-declares aliased component tokens inside theme scopes', () => {
    const themeArtifacts = buildArtifacts(
      emptySources({
        primitive: { radius: { $type: 'dimension', md: { $value: '0.5rem' } } },
        semantic: { surface: { $type: 'dimension', radius: { $value: '{radius.md}' } } },
        component: { card: { $type: 'dimension', radius: { $value: '{surface.radius}' } } },
      }),
    );

    expect(themeArtifacts.lightCss).toContain('--kavo-card-radius: var(--kavo-surface-radius);');
    expect(themeArtifacts.darkCss).toContain('--kavo-card-radius: var(--kavo-surface-radius);');
  });

  it('writes reference metadata into the type declarations', () => {
    expect(artifacts.indexDts).toContain('reference?: string;');
    expect(artifacts.indexDts).toContain('darkReference?: string;');
  });
});
