import { parse, wcagContrast } from 'culori';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { buildTokenRecords } from '../scripts/lib/format';
import { loadTokenSources } from '../scripts/lib/load';

const tokenDirectory = fileURLToPath(new URL('../tokens', import.meta.url));
const records = buildTokenRecords(loadTokenSources(tokenDirectory));

function light(path: string): string {
  const record = records[path];
  if (!record) throw new Error(`Missing light token "${path}".`);
  return record.value;
}

function dark(path: string): string {
  const record = records[path];
  if (!record?.darkValue) throw new Error(`Missing dark token "${path}".`);
  return record.darkValue;
}

function contrast(foreground: string, background: string): number {
  const first = parse(foreground);
  const second = parse(background);
  if (!first || !second) {
    throw new Error(`Could not parse colors: ${foreground} / ${background}`);
  }
  return wcagContrast(first, second);
}

describe('WCAG contrast', () => {
  it.each([
    ['text-primary on canvas', 'color.text-primary', 'color.canvas', 7],
    ['text-secondary on surface', 'color.text-secondary', 'color.surface', 4.5],
    ['text-muted on surface', 'color.text-muted', 'color.surface', 4.5],
    ['text-on-action on action-primary', 'color.text-on-action', 'color.action-primary', 4.5],
    ['border-control on surface', 'color.border-control', 'color.surface', 3],
    ['focus-ring on canvas', 'color.focus-ring', 'color.canvas', 3],
    ['danger-text on surface', 'color.danger-text', 'color.surface', 4.5],
    [
      'success-text-strong on success-surface',
      'color.success-text-strong',
      'color.success-surface',
      4.5,
    ],
    [
      'warning-text-strong on warning-surface',
      'color.warning-text-strong',
      'color.warning-surface',
      4.5,
    ],
    [
      'danger-text-strong on danger-surface',
      'color.danger-text-strong',
      'color.danger-surface',
      4.5,
    ],
    ['text-on-danger on danger', 'color.text-on-danger', 'color.danger', 4.5],
    ['link on surface', 'color.link', 'color.surface', 4.5],
  ])('light: %s >= %d:1', (_label, foreground, background, minimum) => {
    expect(contrast(light(foreground), light(background))).toBeGreaterThanOrEqual(minimum);
  });

  it.each([
    ['text-primary on canvas', 'color.text-primary', 'color.canvas', 7],
    ['text-secondary on surface', 'color.text-secondary', 'color.surface', 4.5],
    ['text-muted on surface', 'color.text-muted', 'color.surface', 4.5],
    ['text-on-action on action-primary', 'color.text-on-action', 'color.action-primary', 4.5],
    ['border-control on surface', 'color.border-control', 'color.surface', 3],
    ['focus-ring on canvas', 'color.focus-ring', 'color.canvas', 3],
    ['danger-text on surface', 'color.danger-text', 'color.surface', 4.5],
    [
      'success-text-strong on success-surface',
      'color.success-text-strong',
      'color.success-surface',
      4.5,
    ],
    [
      'warning-text-strong on warning-surface',
      'color.warning-text-strong',
      'color.warning-surface',
      4.5,
    ],
    [
      'danger-text-strong on danger-surface',
      'color.danger-text-strong',
      'color.danger-surface',
      4.5,
    ],
    ['text-on-danger on danger', 'color.text-on-danger', 'color.danger', 4.5],
    ['link on surface', 'color.link', 'color.surface', 4.5],
  ])('dark: %s >= %d:1', (_label, foreground, background, minimum) => {
    expect(contrast(dark(foreground), dark(background))).toBeGreaterThanOrEqual(minimum);
  });
});
