import type { KnowledgeEntry } from './types';

export interface SearchHit {
  entry: KnowledgeEntry;
  score: number;
}

function scoreEntry(entry: KnowledgeEntry, query: string): number {
  const tokens = query
    .toLowerCase()
    .split(/\s+/u)
    .map((token) => token.trim())
    .filter(Boolean);

  if (tokens.length === 0) return 0;

  const identity = entry.manifest.identity;
  const haystack = [
    entry.id,
    identity.name,
    identity.summary,
    ...identity.tags,
    ...entry.manifest.intent.useWhen,
    ...entry.manifest.intent.avoidWhen,
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;
  for (const token of tokens) {
    if (entry.id.toLowerCase() === token) score += 100;
    else if (entry.id.toLowerCase().includes(token)) score += 60;

    if (identity.name.toLowerCase() === token) score += 80;
    else if (identity.name.toLowerCase().includes(token)) score += 40;

    if (identity.tags.some((tag) => tag.toLowerCase() === token)) score += 30;
    if (identity.summary.toLowerCase().includes(token)) score += 20;
    if (entry.manifest.intent.useWhen.some((use) => use.toLowerCase().includes(token))) {
      score += 15;
    }
    if (haystack.includes(token)) score += 5;
  }

  return score;
}

export function searchEntries(entries: KnowledgeEntry[], query: string): SearchHit[] {
  return entries
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter((hit) => hit.score > 0)
    .toSorted((a, b) => b.score - a.score || a.entry.id.localeCompare(b.entry.id))
    .slice(0, 8);
}
