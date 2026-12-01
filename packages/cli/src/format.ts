import pc from 'picocolors';
import type { KnowledgeEntry } from '@kavo-ui/knowledge';

export function printTable(headers: string[], rows: string[][]): string {
  const widths = headers.map((header, index) =>
    Math.max(header.length, ...rows.map((row) => (row[index] ?? '').length)),
  );
  const renderRow = (row: string[]): string =>
    row
      .map((cell, index) => cell.padEnd(widths[index] ?? 0))
      .join('  ')
      .trimEnd();

  return [
    pc.bold(renderRow(headers)),
    pc.dim(widths.map((width) => '─'.repeat(width)).join('  ')),
    ...rows.map((row) => renderRow(row)),
  ].join('\n');
}

export function statusLabel(status: KnowledgeEntry['manifest']['status']): string {
  switch (status) {
    case 'stable':
      return pc.green(status);
    case 'beta':
      return pc.cyan(status);
    case 'experimental':
      return pc.yellow(status);
    case 'deprecated':
      return pc.red(status);
    default:
      return status;
  }
}

export function entrySummary(entry: KnowledgeEntry): string {
  return entry.manifest.identity.summary;
}

export function entryKindLabel(entry: KnowledgeEntry): string {
  return entry.kind;
}

export function printIssue(level: 'error' | 'warning', message: string): string {
  return level === 'error' ? `${pc.red('error')} ${message}` : `${pc.yellow('warning')} ${message}`;
}
