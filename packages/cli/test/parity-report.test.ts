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
    expect(missing).toHaveLength(0);

    const waveFive = selectParityEntries(parity, { wave: 5 });
    expect(waveFive.map((entry) => entry.id)).toEqual(
      expect.arrayContaining(['select', 'menu', 'combobox', 'autocomplete']),
    );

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
    expect(summary).toContain('components: covered 37 | partial 0 | planned 0 | excluded 0');
    expect(summary).toContain('utilities: covered 1 | partial 0 | planned 0 | excluded 3');
    expect(summary).toContain('missing: 0');
  });
});
