import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadKnowledgeSources } from '../src/load';
import {
  hasParityErrors,
  loadParity,
  parseParity,
  summarizeParity,
  validateParity,
} from '../src/parity';
import { generateParitySchema } from '../src/schema/generate';
import type { ParityManifest } from '../src/schema/parity';

const schemaDirectory = fileURLToPath(new URL('../schema/', import.meta.url));
const parity = loadParity();
const { components } = loadKnowledgeSources();

function fresh(): ParityManifest {
  return structuredClone(parity);
}

describe('Base UI parity ledger', () => {
  it('covers 37 components and 4 utilities exactly once', () => {
    expect(parity.components).toHaveLength(37);
    expect(parity.utilities).toHaveLength(4);

    const ids = [...parity.components, ...parity.utilities].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('maps every existing Kavo component', () => {
    const issues = validateParity(parity, { components });
    expect(issues).toEqual([]);
    expect(hasParityErrors(issues)).toBe(false);
  });

  it('summarizes current coverage', () => {
    const summary = summarizeParity(parity);
    expect(summary.components.total).toBe(37);
    expect(summary.utilities.total).toBe(4);
    expect(
      summary.components.covered +
        summary.components.partial +
        summary.components.planned +
        summary.components.excluded,
    ).toBe(37);
    expect(summary.missing).toHaveLength(0);
    expect(summary.components.covered).toBe(37);
  });

  it('generates a draft 2020-12 JSON Schema that validates the ledger', () => {
    const schema = generateParitySchema();
    expect(schema.$schema).toBe('https://json-schema.org/draft/2020-12/schema');
    expect(schema.$id).toBe('https://kavo.dev/schema/parity.v1.json');

    const ajv = new Ajv2020({ allErrors: true, strict: false });
    addFormats(ajv);
    const validate = ajv.compile(schema);
    expect(validate(parity)).toBe(true);

    const checkedIn = JSON.parse(
      readFileSync(`${schemaDirectory}/parity.schema.json`, 'utf8'),
    ) as Record<string, unknown>;
    expect(checkedIn).toEqual(schema);
  });

  it('rejects malformed ledgers', () => {
    const duplicate = fresh();
    duplicate.components[1] = structuredClone(duplicate.components[0]!);
    expect(() => parseParity(duplicate)).toThrow(/Duplicate parity id/u);

    const missingWave = fresh();
    missingWave.components[0]!.wave = null;
    expect(() => parseParity(missingWave)).toThrow(
      /Every delivered or planned entry needs a wave/u,
    );

    const coveredWithGap = fresh();
    coveredWithGap.components[0]!.status = 'covered';
    coveredWithGap.components[0]!.gaps = ['still broken'];
    coveredWithGap.components[0]!.kavo = ['button'];
    expect(() => parseParity(coveredWithGap)).toThrow(/covered entries cannot carry gaps/u);

    const excludedWithoutReason = fresh();
    excludedWithoutReason.components[0]!.status = 'excluded';
    excludedWithoutReason.components[0]!.wave = null;
    excludedWithoutReason.components[0]!.reason = '';
    expect(() => parseParity(excludedWithoutReason)).toThrow(/excluded entries need a reason/u);

    const excludedPartMismatch = fresh();
    excludedPartMismatch.components[1]!.excludedParts = [{ part: 'Root', reason: 'test' }];
    expect(() => parseParity(excludedPartMismatch)).toThrow(
      /Excluded part "Root" must map to null/u,
    );

    const wrongCount = fresh();
    wrongCount.components.pop();
    expect(() => parseParity(wrongCount)).toThrow(/Invalid parity manifest/u);
  });

  it('rejects unknown Kavo component references', () => {
    const broken = fresh();
    broken.components[0]!.status = 'partial';
    broken.components[0]!.kavo = ['missing-component'];
    broken.components[0]!.gaps = ['not implemented'];
    const issues = validateParity(broken, { components });
    expect(issues.some((issue) => issue.code === 'parity.kavo-unknown')).toBe(true);
  });
});
