import type { TokenRecord } from './types';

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

const radiusMap: Array<[string, string]> = [
  ['control', 'radius.md'],
  ['dialog', 'dialog.radius'],
];

const fontMap: Array<[string, string]> = [
  ['sans', 'font.family.sans'],
  ['mono', 'font.family.mono'],
];

export function renderTailwind(records: TokenRecord): string {
  const lines: string[] = ['@theme inline {'];
  for (const [name, path] of colorMap) {
    const record = records[path];
    if (record) lines.push(`  --color-${name}: var(${record.cssVar});`);
  }

  for (const [name, path] of radiusMap) {
    const record = records[path];
    if (record) lines.push(`  --radius-${name}: var(${record.cssVar});`);
  }

  for (const [name, path] of fontMap) {
    const record = records[path];
    if (record) lines.push(`  --font-${name}: var(${record.cssVar});`);
  }

  const shadow = records['shadow.overlay'];
  if (shadow) lines.push(`  --shadow-overlay: var(${shadow.cssVar});`);

  lines.push('}', '');
  return lines.join('\n');
}
