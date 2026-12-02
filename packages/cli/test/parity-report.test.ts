import { loadParity } from '@kavo-ui/knowledge';
import { describe, expect, it } from 'vitest';
import { parityRows, paritySummary, selectParityEntries } from '../src/parity-report';

const parity = loadParity();

describe('parity report', () => {
  it('selects all entries by default', () => {
    expect(selectParityEntries(parity)).toHaveLength(41);
  });

  it('filters missing and wave entries', () => {
    const missing = selectParityEntries(parity, { missing: true });
    expect(missing).toHaveLength(13);
    expect(new Set(missing.map((entry) => entry.status))).toEqual(new Set(['planned', 'partial']));

    const waveOne = selectParityEntries(parity, { wave: 1 });
    expect(waveOne.map((entry) => entry.id)).toEqual(
      expect.arrayContaining(['field', 'checkbox', 'checkbox-group', 'switch', 'radio-group']),
    );
    expect(waveOne.every((entry) => entry.wave === 1)).toBe(true);

    const waveZero = selectParityEntries(parity, { wave: 0 });
    expect(waveZero.map((entry) => entry.id)).toEqual(['direction-provider']);
  });

  it('renders stable table rows', () => {
    const entries = selectParityEntries(parity, { wave: 0 });
    expect(parityRows(entries)).toEqual([['covered', '0', 'direction-provider', '—', '—']]);
  });

  it('summarizes component and utility coverage', () => {
    const summary = paritySummary(parity);
    expect(summary).toContain('Base UI 1.9.0 — 37 components / 4 utilities');
    expect(summary).toContain('components: covered 24 | partial 1 | planned 12 | excluded 0');
    expect(summary).toContain('utilities: covered 1 | partial 0 | planned 0 | excluded 3');
    expect(summary).toContain('missing: 13');
  });
});
