import type { FlatToken } from './flatten';

export interface ResolvedToken extends FlatToken {
  resolved: unknown;
  /** Direct alias target when the value is a single DTCG reference. */
  reference?: string;
}

const aliasPattern = /^\{([^}]+)\}$/u;

/** Return the target path of a pure DTCG reference (`{color.neutral.50}`), if any. */
export function referencePath(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  return aliasPattern.exec(value)?.[1];
}

export function createLookup(tokens: FlatToken[]): Map<string, FlatToken> {
  const lookup = new Map<string, FlatToken>();
  for (const token of tokens) {
    lookup.set(token.path, token);
  }
  return lookup;
}

/**
 * Resolve DTCG alias values such as `{color.neutral.900}` recursively.
 * Composite values (shadow, cubicBezier) are traversed too.
 */
export function resolveValue(
  value: unknown,
  lookup: Map<string, FlatToken>,
  stack: string[] = [],
): unknown {
  if (typeof value === 'string') {
    const reference = referencePath(value);
    if (!reference) return value;

    if (stack.includes(reference)) {
      throw new Error(`Circular token reference: ${[...stack, reference].join(' -> ')}`);
    }
    const target = lookup.get(reference);
    if (!target) {
      throw new Error(
        `Unknown token reference "${reference}"${stack.length > 0 ? ` from "${stack.at(-1)}"` : ''}.`,
      );
    }
    return resolveValue(target.value, lookup, [...stack, reference]);
  }

  if (Array.isArray(value)) {
    return value.map((item) => resolveValue(item, lookup, stack));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, resolveValue(entry, lookup, stack)]),
    );
  }

  return value;
}

export function resolveTokens(
  tokens: FlatToken[],
  lookup: Map<string, FlatToken>,
): ResolvedToken[] {
  return tokens.map((token) => {
    const reference = referencePath(token.value);
    return {
      ...token,
      resolved: resolveValue(token.value, lookup, [token.path]),
      ...(reference ? { reference } : {}),
    };
  });
}
