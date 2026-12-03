import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import {
  declarationVariables,
  parseCss,
  parseDeclarations,
  selectorAttributes,
  selectorClasses,
  stripComments,
} from './style-css';
import {
  collectAttributes,
  collectClasses,
  collectVariables,
  sourceText,
  stylesDirectory,
  tokenVariables,
} from './style-sources';
import { classWaivers, valueWaivers, variableWaivers } from './style-waivers';

const styleFiles = readdirSync(stylesDirectory).filter(
  (file) => file.endsWith('.css') && file !== 'index.css',
);

const rules = styleFiles.flatMap((file) =>
  parseCss(file, stripComments(readFileSync(join(stylesDirectory, file), 'utf8'))),
);

const cssClasses = new Map<string, Set<string>>();
const cssAttributes = new Set<string>();
const cssVariables = new Set<string>();

for (const rule of rules) {
  for (const className of selectorClasses(rule.selector)) {
    const files = cssClasses.get(className) ?? new Set<string>();
    files.add(rule.file);
    cssClasses.set(className, files);
  }
  for (const name of selectorAttributes(rule.selector)) cssAttributes.add(name);
  for (const declaration of parseDeclarations(rule.declarations)) {
    for (const name of declarationVariables(declaration.value)) cssVariables.add(name);
  }
}

const sources = sourceText();
const sourceClasses = new Set(collectClasses(sources));
const sourceAttributes = new Set(collectAttributes(sources));
const sourceVariables = new Set(collectVariables(sources));
const tokens = tokenVariables();

const waivedValue = (file: string, value: string): boolean =>
  valueWaivers.some((waiver) => waiver.file === file && value.includes(waiver.value));

export function orphanCssClasses(): string[] {
  return [...cssClasses.entries()]
    .filter(([name]) => !sourceClasses.has(name) && !(name in classWaivers))
    .map(([name, files]) => `${name} (${[...files].toSorted().join(', ')})`)
    .toSorted((left, right) => left.localeCompare(right));
}

export function unstyledSourceClasses(): string[] {
  return [...sourceClasses]
    .filter((name) => !cssClasses.has(name) && !(name in classWaivers))
    .toSorted((left, right) => left.localeCompare(right));
}

export function missingContractAttributes(): string[] {
  return [...cssAttributes]
    .filter((name) => !sourceAttributes.has(name))
    .toSorted((left, right) => left.localeCompare(right));
}

export function unresolvedVariables(): string[] {
  return [...cssVariables]
    .filter((name) => !tokens.has(name) && !sourceVariables.has(name) && !(name in variableWaivers))
    .toSorted((left, right) => left.localeCompare(right));
}

export function rawColorOffenders(): string[] {
  return rules.flatMap((rule) =>
    parseDeclarations(rule.declarations)
      .filter(
        (declaration) =>
          /#[0-9a-f]{3,8}\b|(?:rgb|hsl|oklch|lab|lch)\(/iu.test(declaration.value) &&
          !waivedValue(rule.file, declaration.value),
      )
      .map(
        (declaration) =>
          `${rule.file} ${rule.selector} { ${declaration.property}: ${declaration.value} }`,
      ),
  );
}

export function rawDurationOffenders(): string[] {
  return rules.flatMap((rule) =>
    parseDeclarations(rule.declarations)
      .flatMap((declaration) =>
        (declaration.value.match(/\b\d+(?:\.\d+)?m?s\b/gu) ?? []).map((duration) => ({
          declaration,
          duration,
        })),
      )
      .filter(({ duration }) => !waivedValue(rule.file, duration))
      .map(
        ({ declaration }) =>
          `${rule.file} ${rule.selector} { ${declaration.property}: ${declaration.value} }`,
      ),
  );
}

const tokenReference = /var\(--kavo-[a-z0-9-]+\)/gu;
const tokenDerived = new Set(['0', '50%', '9999px', 'inherit', 'none']);
const shapeProperties = new Set(['border-radius', 'box-shadow', 'font-family']);

export function shapeOffenders(): string[] {
  return rules.flatMap((rule) =>
    parseDeclarations(rule.declarations)
      .filter((declaration) => shapeProperties.has(declaration.property))
      .filter((declaration) => !isTokenShape(declaration.value))
      .map(
        (declaration) =>
          `${rule.file} ${rule.selector} { ${declaration.property}: ${declaration.value} }`,
      ),
  );
}

function isTokenShape(value: string): boolean {
  if (value.startsWith('calc(') && /var\(--kavo-/u.test(value)) return true;
  const remainder = value.replaceAll(tokenReference, '').trim();
  if (!remainder) return true;
  return remainder.split(/\s+/u).every((part) => tokenDerived.has(part));
}

const controlClasses = [
  '.kavo-button',
  '.kavo-input',
  '.kavo-number-field-button',
  '.kavo-otp-field-input',
  '.kavo-select-trigger',
  '.kavo-tabs-trigger',
  '.kavo-toggle',
  '.kavo-toolbar-button',
  '.kavo-toolbar-input',
  '.kavo-toolbar-link',
];

const controlProperties = new Set(['block-size', 'height', 'inline-size']);
const controlValuePattern =
  /^(?:var\(--kavo-[a-z0-9-]+\)|calc\(|100%$|auto$|fit-content$|0$|none$)/u;

export function controlGeometryOffenders(): string[] {
  return rules
    .filter((rule) => controlClasses.some((name) => rule.selector.includes(name)))
    .flatMap((rule) =>
      parseDeclarations(rule.declarations)
        .filter(
          (declaration) =>
            controlProperties.has(declaration.property) &&
            !controlValuePattern.test(declaration.value),
        )
        .map(
          (declaration) =>
            `${rule.file} ${rule.selector} { ${declaration.property}: ${declaration.value} }`,
        ),
    );
}

export function styleImportProblems(): string[] {
  const index = stripComments(readFileSync(join(stylesDirectory, 'index.css'), 'utf8'));
  const imports = [...index.matchAll(/@import\s+'\.\/([^']+\.css)'/gu)].flatMap((match) =>
    match[1] ? [match[1]] : [],
  );
  const imported = new Set(imports);
  const problems: string[] = [];

  if (imports.length !== imported.size) problems.push('index.css imports a file twice');
  for (const file of styleFiles) {
    if (!imported.has(file)) problems.push(`index.css is missing ${file}`);
  }
  for (const file of imported) {
    if (!styleFiles.includes(file)) problems.push(`index.css imports a missing ${file}`);
  }
  return problems.toSorted((left, right) => left.localeCompare(right));
}
