import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { traceEntry, type TraceResult } from './trace';
import type { KnowledgeBundle, KnowledgeEntry } from './types';

export interface ValidationIssue {
  level: 'error' | 'warning';
  code: string;
  message: string;
}

export interface ValidationResult {
  id: string;
  kind: 'component' | 'pattern';
  status: string;
  issues: ValidationIssue[];
  trace: TraceResult;
}

export interface ValidateOptions {
  root?: string;
  trace?: boolean;
  strict?: boolean;
  knownIds?: Set<string>;
}

function readStoryExports(path: string): Set<string> {
  if (!existsSync(path)) return new Set();
  const content = readFileSync(path, 'utf8');
  const exports = new Set<string>();
  const constPattern = /export\s+const\s+([A-Za-z0-9_]+)/gu;
  const functionPattern = /export\s+function\s+([A-Za-z0-9_]+)/gu;
  for (const pattern of [constPattern, functionPattern]) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(content)) !== null) {
      const name = match[1];
      if (name) exports.add(name);
    }
  }
  return exports;
}

function escapeRegExp(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/gu, '\\$&');
}

/** A part is demonstrated when the story renders `<Part>` or `.<Part>`. */
function rendersPart(storyContent: string, part: string): boolean {
  return new RegExp(`(?:<|\\.)${escapeRegExp(part)}\\b`, 'u').test(storyContent);
}

export function validateEntry(
  entry: KnowledgeEntry,
  options: ValidateOptions = {},
): ValidationResult {
  const root = options.root ?? process.cwd();
  const issues: ValidationIssue[] = [];
  const manifest = entry.manifest;
  const add = (level: ValidationIssue['level'], code: string, message: string): void => {
    issues.push({ level, code, message });
  };
  const requireFile = (path: string, code: string, label: string): void => {
    if (!path) return;
    if (!existsSync(join(root, path))) {
      add('error', code, `Missing ${label}: ${path}`);
    }
  };

  if (entry.kind === 'component') {
    requireFile(entry.paths.source, 'source.missing', 'implementation source');
    requireFile(entry.paths.guide, 'guide.missing', 'component guide');
    for (const example of entry.paths.examples) {
      requireFile(example, 'example.missing', 'example');
    }
  } else {
    requireFile(entry.paths.guide, 'guide.missing', 'pattern guide');
    for (const example of entry.paths.examples) {
      requireFile(example, 'example.missing', 'example');
    }
    for (const component of entry.manifest.requirements.components) {
      if (options.knownIds && !options.knownIds.has(component)) {
        add('error', 'pattern.unknown-component', `Unknown component in pattern: ${component}`);
      }
    }
  }

  if (entry.docs.guide.trim().length === 0) {
    add('error', 'docs.guide-empty', `Missing guide content: ${entry.paths.guide}`);
  }
  if (entry.docs.examples.length !== entry.paths.examples.length) {
    add(
      'error',
      'docs.examples-mismatch',
      `Embedded examples (${entry.docs.examples.length}) do not match documentation.examples (${entry.paths.examples.length}).`,
    );
  }
  for (const example of entry.docs.examples) {
    if (example.code.trim().length === 0) {
      add('error', 'docs.example-empty', `Missing example content: ${example.path}`);
    }
  }

  requireFile(entry.paths.storyFile, 'story.missing', 'story file');
  const storyExports = readStoryExports(join(root, entry.paths.storyFile));
  for (const story of manifest.verification.stories) {
    if (!storyExports.has(story)) {
      add(
        'error',
        'story.export-missing',
        `Missing story export "${story}" in ${entry.paths.storyFile}`,
      );
    }
  }

  const componentManifest = entry.manifest.kind === 'component' ? entry.manifest : null;
  if (componentManifest && manifest.status !== 'deprecated') {
    const storyContent = existsSync(join(root, entry.paths.storyFile))
      ? readFileSync(join(root, entry.paths.storyFile), 'utf8')
      : '';
    const waivedParts = new Set(
      (manifest.verification.partWaivers ?? []).map((waiver) => waiver.part),
    );
    for (const part of componentManifest.anatomy) {
      if (part.name === 'Root' || waivedParts.has(part.name)) continue;
      if (rendersPart(storyContent, part.name)) continue;
      add(
        'error',
        'story.part-missing',
        `Anatomy part "${part.name}" is not demonstrated in ${entry.paths.storyFile}.`,
      );
    }
  }

  for (const file of entry.paths.testFiles) {
    requireFile(file, 'test.missing', 'test file');
  }

  for (const review of manifest.verification.visualReview) {
    for (const screenshot of review.screenshots) {
      requireFile(screenshot, 'visual.screenshot-missing', 'visual review screenshot');
    }
  }

  const rules =
    entry.manifest.kind === 'component' ? entry.manifest.behavior : entry.manifest.behaviors;

  const trace = traceEntry(entry, root);
  if (options.trace) {
    for (const id of trace.missing) {
      add('error', 'behavior.trace-missing', `No test file contains behavior testId "${id}".`);
    }
  }

  if (manifest.status === 'beta' || manifest.status === 'stable') {
    if (manifest.verification.stories.length === 0) {
      add('error', 'gate.stories', `${manifest.status} requires at least one story.`);
    }
    if (manifest.verification.testFiles.length === 0) {
      add('error', 'gate.tests', `${manifest.status} requires at least one test file.`);
    }
    if (!manifest.verification.a11y.axe) {
      add('error', 'gate.axe', `${manifest.status} requires automated axe coverage.`);
    }
    if (!manifest.verification.visual) {
      add(
        'error',
        'gate.visual',
        `${manifest.status} requires automated visual contract coverage.`,
      );
    }
    for (const rule of rules) {
      if (rule.level === 'must' && rule.testIds.length === 0) {
        add(
          'error',
          'behavior.missing-test-id',
          `Behavior "${rule.id}" is must but has no testIds.`,
        );
      }
    }
  }

  if (manifest.status === 'stable') {
    if (!manifest.verification.visualReview.some((review) => review.result === 'pass')) {
      add('error', 'gate.visual-review', 'stable requires a passing visual review.');
    }
    if (!manifest.verification.a11y.manual.some((check) => check.result === 'pass')) {
      add('error', 'gate.manual-a11y', 'stable requires a passing manual accessibility review.');
    }
    for (const rule of rules) {
      if (rule.testIds.length === 0) {
        add('error', 'gate.behavior-evidence', `Behavior "${rule.id}" has no testIds.`);
      }
    }
    if (trace.missing.length > 0) {
      add('error', 'gate.trace', `stable has untraced behaviors: ${trace.missing.join(', ')}`);
    }
  }

  if (options.strict) {
    for (const issue of issues) {
      if (issue.level === 'warning') issue.level = 'error';
    }
  }

  return {
    id: manifest.id,
    kind: entry.kind,
    status: manifest.status,
    issues,
    trace,
  };
}

export function validateBundle(
  bundle: KnowledgeBundle,
  options: ValidateOptions = {},
): ValidationResult[] {
  const knownIds = options.knownIds ?? new Set(bundle.components.map((entry) => entry.id));
  return [...bundle.components, ...bundle.patterns].map((entry) =>
    validateEntry(entry, { ...options, knownIds }),
  );
}

export function hasErrors(results: ValidationResult[]): boolean {
  return results.some((result) => result.issues.some((issue) => issue.level === 'error'));
}
