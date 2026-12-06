import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildArtifacts, buildTokenRecords, type TokenSources } from '../scripts/lib/format';
import { flattenTokens } from '../scripts/lib/flatten';
import { loadTokenSources } from '../scripts/lib/load';

const tokenDirectory = fileURLToPath(new URL('../tokens', import.meta.url));
const sources = loadTokenSources(tokenDirectory);

function emptySources(parts: Partial<TokenSources> = {}): TokenSources {
  return { primitive: {}, semantic: {}, dark: {}, component: {}, ...parts };
}

describe('tailwind extensions', () => {
  it('reads a single name from a token', () => {
    const tokens = flattenTokens({
      color: {
        $type: 'color',
        canvas: {
          $value: 'oklch(1 0 0)',
          $extensions: { kavo: { tailwind: '--color-canvas' } },
        },
      },
    });
    expect(tokens[0]?.tailwind).toEqual(['--color-canvas']);
  });

  it('accepts name arrays', () => {
    const tokens = flattenTokens({
      color: {
        $type: 'color',
        'text-on-action': {
          $value: 'oklch(1 0 0)',
          $extensions: { kavo: { tailwind: ['--color-a', '--color-b'] } },
        },
      },
    });
    expect(tokens[0]?.tailwind).toEqual(['--color-a', '--color-b']);
  });

  it('ignores extensions on groups', () => {
    const tokens = flattenTokens({
      color: {
        $type: 'color',
        $extensions: { kavo: { tailwind: '--color-group' } },
        canvas: { $value: 'oklch(1 0 0)' },
      },
    });
    expect(tokens[0]?.tailwind).toBeUndefined();
  });

  it('rejects malformed extensions', () => {
    expect(() =>
      flattenTokens({
        color: {
          $type: 'color',
          canvas: { $value: 'oklch(1 0 0)', $extensions: { kavo: { tailwind: 'color' } } },
        },
      }),
    ).toThrow(/invalid Tailwind variable/u);

    expect(() =>
      flattenTokens({
        color: {
          $type: 'color',
          canvas: { $value: 'oklch(1 0 0)', $extensions: { kavo: { tailwind: [] } } },
        },
      }),
    ).toThrow(/invalid \$extensions/u);
  });
});

describe('tailwind adapter', () => {
  const artifacts = buildArtifacts(sources);

  it('generates every annotated variable from the token sources', () => {
    const lines = artifacts.tailwindCss
      .split('\n')
      .filter((line) => line.trimStart().startsWith('--'));
    const names = lines.map((line) => line.trim().split(':')[0]);

    expect(lines).toHaveLength(25);
    expect(new Set(names).size).toBe(25);
    expect(artifacts.tailwindCss).toContain('@theme inline');
    expect(artifacts.tailwindCss).toContain('--color-canvas: var(--kavo-color-canvas);');
    expect(artifacts.tailwindCss).toContain('--radius-control: var(--kavo-radius-md);');
    expect(artifacts.tailwindCss).toContain('--font-sans: var(--kavo-font-family-sans);');
    expect(artifacts.tailwindCss).toContain('--shadow-overlay: var(--kavo-shadow-overlay);');
    expect(artifacts.tailwindCss).toContain(
      '--color-danger-foreground: var(--kavo-color-text-on-danger);',
    );
  });

  it('rejects duplicate tailwind variables', () => {
    expect(() =>
      buildTokenRecords(
        emptySources({
          primitive: {
            a: {
              $type: 'dimension',
              $value: '1px',
              $extensions: { kavo: { tailwind: '--radius-a' } },
            },
            b: {
              $type: 'dimension',
              $value: '2px',
              $extensions: { kavo: { tailwind: '--radius-a' } },
            },
          },
        }),
      ),
    ).toThrow(/duplicate Tailwind variable/u);
  });

  it('rejects tailwind extensions on dark overrides', () => {
    expect(() =>
      buildTokenRecords(
        emptySources({
          semantic: { color: { $type: 'color', canvas: { $value: 'oklch(1 0 0)' } } },
          dark: {
            color: {
              $type: 'color',
              canvas: {
                $value: 'oklch(0 0 0)',
                $extensions: { kavo: { tailwind: '--color-canvas' } },
              },
            },
          },
        }),
      ),
    ).toThrow(/dark theme/u);
  });

  it('writes tailwind metadata into the type declarations', () => {
    expect(artifacts.indexDts).toContain('tailwind?: string[];');
  });
});
