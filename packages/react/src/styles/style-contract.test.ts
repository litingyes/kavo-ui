import { describe, expect, it } from 'vitest';
import {
  controlGeometryOffenders,
  missingContractAttributes,
  orphanCssClasses,
  rawColorOffenders,
  rawDurationOffenders,
  shapeOffenders,
  styleImportProblems,
  unresolvedVariables,
  unstyledSourceClasses,
} from './style-analysis';

describe('style contract', () => {
  it('emits every CSS class hook from source or waives it', () => {
    expect(orphanCssClasses()).toEqual([]);
  });

  it('styles every source class hook or waives it', () => {
    expect(unstyledSourceClasses()).toEqual([]);
  });

  it('reads every data hook from a contract', () => {
    expect(missingContractAttributes()).toEqual([]);
  });

  it('resolves every custom property to a token or a runtime variable', () => {
    expect(unresolvedVariables()).toEqual([]);
  });

  it('uses tokens instead of raw colors', () => {
    expect(rawColorOffenders()).toEqual([]);
  });

  it('uses motion tokens instead of raw durations', () => {
    expect(rawDurationOffenders()).toEqual([]);
  });

  it('uses tokens for shape and font declarations', () => {
    expect(shapeOffenders()).toEqual([]);
  });

  it('sizes controls with control-height tokens', () => {
    expect(controlGeometryOffenders()).toEqual([]);
  });

  it('imports every style file exactly once', () => {
    expect(styleImportProblems()).toEqual([]);
  });
});
