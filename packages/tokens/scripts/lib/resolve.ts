import type { FlatToken } from './flatten';

export interface ResolvedToken extends FlatToken {
  resolved: unknown;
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
    const match = /^\{([^}]+)\}$/u.exec(value);
    if (!match) return value;

    const reference = match[1];
    if (!reference) {
      throw new Error(`Malformed token reference "${value}".`);
    }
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
  return tokens.map((token) => ({
    ...token,
    resolved: resolveValue(token.value, lookup, [token.path]),
  }));
}
