export * from './schema/index';
export type {
  ApiComponent,
  ApiProp,
  ComponentEntry,
  KnowledgeBundle,
  KnowledgeEntry,
  KnowledgePaths,
  PatternEntry,
} from './types';
export {
  REPOSITORY_ROOT,
  loadComponentDirectory,
  loadKnowledgeSources,
  loadPatternDirectory,
  type LoadOptions,
} from './load';
export { extractApi } from './api';
export {
  PARITY_SOURCE,
  hasParityErrors,
  loadParity,
  parseParity,
  readParity,
  summarizeParity,
  validateParity,
  type ParityCounts,
  type ParityIssue,
  type ParitySummary,
} from './parity';
export {
  validateBundle,
  validateEntry,
  hasErrors,
  type ValidateOptions,
  type ValidationIssue,
  type ValidationResult,
} from './validate';
export { traceEntry, type TraceResult } from './trace';
export { searchEntries, type SearchHit } from './search';
export { renderEntryMarkdown, type RenderSection } from './render';
