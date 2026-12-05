export * from './schema/index';
export type {
  ApiComponent,
  ApiProp,
  ComponentEntry,
  KnowledgeBundle,
  KnowledgeDocs,
  KnowledgeEntry,
  KnowledgeExample,
  KnowledgePaths,
  PatternEntry,
} from './types';
export { readKnowledgeDocs, stripStorybookGuide, type KnowledgeExampleSource } from './docs';
export {
  REPOSITORY_ROOT,
  loadComponentDirectory,
  loadKnowledgeSources,
  loadPatternDirectory,
  type LoadOptions,
} from './load';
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
export { RENDER_SECTIONS, renderEntryMarkdown, type RenderSection } from './render';
