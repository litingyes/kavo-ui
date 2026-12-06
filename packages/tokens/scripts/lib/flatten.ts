export interface FlatToken {
  path: string;
  type: string;
  value: unknown;
  description?: string;
  /** Tailwind `@theme` variables this token exposes, from `$extensions.kavo.tailwind`. */
  tailwind?: string[];
}

type TokenNode = Record<string, unknown>;

const tailwindVariablePattern = /^--(?:color|radius|font|shadow)-[a-z0-9-]+$/u;

function readTailwindNames(node: TokenNode, path: string): string[] | undefined {
  const extensions = node.$extensions;
  if (!extensions || typeof extensions !== 'object' || Array.isArray(extensions)) return undefined;

  const kavo = (extensions as Record<string, unknown>).kavo;
  if (!kavo || typeof kavo !== 'object' || Array.isArray(kavo)) return undefined;

  const raw = (kavo as Record<string, unknown>).tailwind;
  if (raw === undefined) return undefined;

  const list = typeof raw === 'string' ? [raw] : raw;
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error(`Token "${path}" has an invalid $extensions.kavo.tailwind value.`);
  }

  const names: string[] = [];
  for (const name of list) {
    if (typeof name !== 'string' || !tailwindVariablePattern.test(name)) {
      throw new Error(`Token "${path}" exposes an invalid Tailwind variable "${String(name)}".`);
    }
    names.push(name);
  }
  return names;
}

/**
 * Walk a DTCG token tree and return a flat, sorted list of tokens.
 * `$type` is inherited from the nearest ancestor group.
 */
export function flattenTokens(tree: TokenNode, inheritedType?: string): FlatToken[] {
  const tokens: FlatToken[] = [];
  const seen = new Set<string>();

  const walk = (node: TokenNode, path: string, type: string | undefined): void => {
    const nodeType = typeof node.$type === 'string' ? node.$type : type;

    if (Object.prototype.hasOwnProperty.call(node, '$value')) {
      if (!nodeType) {
        throw new Error(`Token "${path || '(root)'}" is missing a $type.`);
      }
      if (seen.has(path)) {
        throw new Error(`Duplicate token "${path}".`);
      }
      seen.add(path);
      const token: FlatToken = { path, type: nodeType, value: node.$value };
      if (typeof node.$description === 'string') {
        token.description = node.$description;
      }
      const tailwind = readTailwindNames(node, path);
      if (tailwind) token.tailwind = tailwind;
      tokens.push(token);
      return;
    }

    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      if (typeof child !== 'object' || child === null || Array.isArray(child)) {
        throw new Error(`Token group "${path ? `${path}.${key}` : key}" must be an object.`);
      }
      walk(child as TokenNode, path ? `${path}.${key}` : key, nodeType);
    }
  };

  walk(tree, '', inheritedType);
  return tokens.toSorted((a, b) => a.path.localeCompare(b.path));
}

export function cssVarFor(path: string): string {
  const normalized = path
    .toLowerCase()
    .replaceAll(/[^a-z0-9-]+/gu, '-')
    .replaceAll(/^-+|-+$/gu, '');
  return `--kavo-${normalized}`;
}
