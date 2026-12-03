export interface CssRule {
  file: string;
  selector: string;
  declarations: string;
}

export interface CssDeclaration {
  property: string;
  value: string;
}

export function stripComments(css: string): string {
  return css.replaceAll(/\/\*[\s\S]*?\*\//gu, '');
}

function matchingBrace(css: string, openIndex: number): number {
  let depth = 0;
  for (let index = openIndex; index < css.length; index += 1) {
    const character = css[index];
    if (character === '{') depth += 1;
    else if (character === '}') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  throw new Error('Unbalanced CSS block.');
}

export function splitSelectorList(selector: string): string[] {
  const selectors: string[] = [];
  let depth = 0;
  let current = '';
  for (const character of selector) {
    if (character === '(') depth += 1;
    else if (character === ')') depth -= 1;
    if (character === ',' && depth === 0) {
      if (current.trim()) selectors.push(current.trim());
      current = '';
      continue;
    }
    current += character;
  }
  if (current.trim()) selectors.push(current.trim());
  return selectors;
}

export function parseCss(file: string, css: string): CssRule[] {
  const rules: CssRule[] = [];
  let prelude = '';
  let index = 0;

  while (index < css.length) {
    const character = css[index];
    if (character === '{') {
      const selector = prelude.trim();
      prelude = '';
      const close = matchingBrace(css, index);
      const block = css.slice(index + 1, close);
      if (selector.startsWith('@keyframes')) {
        index = close + 1;
        continue;
      }
      if (selector.startsWith('@')) {
        for (const inner of parseCss(file, block)) rules.push(inner);
        index = close + 1;
        continue;
      }
      for (const part of splitSelectorList(selector)) {
        rules.push({ file, selector: part, declarations: block });
      }
      index = close + 1;
      continue;
    }
    if (character === ';' || character === '}') {
      prelude = '';
      index += 1;
      continue;
    }
    prelude += character;
    index += 1;
  }

  return rules;
}

export function parseDeclarations(source: string): CssDeclaration[] {
  const declarations: CssDeclaration[] = [];
  for (const part of source.split(';')) {
    const colon = part.indexOf(':');
    if (colon === -1) continue;
    const property = part.slice(0, colon).trim().toLowerCase();
    const value = part.slice(colon + 1).trim();
    if (property && value) declarations.push({ property, value });
  }
  return declarations;
}

export function selectorClasses(selector: string): string[] {
  const classes = new Set<string>();
  for (const name of selector.match(/\.([a-z][a-z0-9-]*)/gu) ?? []) {
    const className = name.slice(1);
    if (className.startsWith('kavo-')) classes.add(className);
  }
  return [...classes];
}

export function selectorAttributes(selector: string): string[] {
  return [
    ...new Set((selector.match(/\[(data-kavo-[a-z0-9-]+)/gu) ?? []).map((part) => part.slice(1))),
  ];
}

export function declarationVariables(value: string): string[] {
  return [...new Set(value.match(/--kavo-[a-z0-9-]+/gu) ?? [])];
}
