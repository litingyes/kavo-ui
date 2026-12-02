import { z } from 'zod';
import { ComponentCategory } from './common';

export const BASE_UI_COMPONENT_COUNT = 37;
export const BASE_UI_UTILITY_COUNT = 4;

export const ParityStatus = z.enum(['covered', 'partial', 'planned', 'excluded']);

export const ExcludedPart = z
  .object({
    part: z.string().min(1),
    reason: z.string().min(1),
  })
  .strict();

export const ExcludedScenario = z
  .object({
    scenario: z.string().min(1),
    reason: z.string().min(1),
  })
  .strict();

export const ParityEntry = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
    name: z.string().min(1),
    category: ComponentCategory,
    status: ParityStatus,
    wave: z.number().int().min(0).max(6).nullable(),
    kavo: z.array(z.string().min(1)).default([]),
    parts: z.record(z.string(), z.string().nullable()).default({}),
    excludedParts: z.array(ExcludedPart).default([]),
    scenarios: z.array(z.string().min(1)).min(1),
    gaps: z.array(z.string().min(1)).default([]),
    excludedScenarios: z.array(ExcludedScenario).default([]),
    reason: z.string().default(''),
    notes: z.string().default(''),
    implementation: z.string().default(''),
  })
  .strict()
  .superRefine((entry, context) => {
    if (entry.status !== 'excluded' && entry.wave === null) {
      context.addIssue({
        code: 'custom',
        path: ['wave'],
        message: 'Every delivered or planned entry needs a wave.',
      });
    }

    if (entry.status === 'excluded' && entry.wave !== null) {
      context.addIssue({
        code: 'custom',
        path: ['wave'],
        message: 'Excluded entries cannot claim a delivery wave.',
      });
    }

    if (entry.status === 'covered' && entry.gaps.length > 0) {
      context.addIssue({
        code: 'custom',
        path: ['gaps'],
        message: 'covered entries cannot carry gaps.',
      });
    }

    if (entry.status === 'partial' && entry.gaps.length === 0) {
      context.addIssue({
        code: 'custom',
        path: ['gaps'],
        message: 'partial entries need at least one gap.',
      });
    }

    if (entry.status === 'excluded' && entry.reason.trim().length === 0) {
      context.addIssue({
        code: 'custom',
        path: ['reason'],
        message: 'excluded entries need a reason.',
      });
    }

    const mappedParts = new Set(Object.keys(entry.parts));
    for (const excluded of entry.excludedParts) {
      if (!mappedParts.has(excluded.part)) {
        context.addIssue({
          code: 'custom',
          path: ['excludedParts'],
          message: `Excluded part "${excluded.part}" is not listed in parts.`,
        });
      } else if (entry.parts[excluded.part] !== null) {
        context.addIssue({
          code: 'custom',
          path: ['parts', excluded.part],
          message: `Excluded part "${excluded.part}" must map to null.`,
        });
      }
    }
  });

export const ParityManifest = z
  .object({
    $schema: z.string().min(1),
    library: z
      .object({
        name: z.string().min(1),
        package: z.string().min(1),
        docs: z.url(),
        snapshot: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
        version: z.string().min(1),
      })
      .strict(),
    components: z.array(ParityEntry).length(BASE_UI_COMPONENT_COUNT),
    utilities: z.array(ParityEntry).length(BASE_UI_UTILITY_COUNT),
    extensions: z
      .array(
        z
          .object({
            id: z.string().min(1),
            name: z.string().min(1),
            reason: z.string().min(1),
          })
          .strict(),
      )
      .default([]),
    exclusions: z
      .array(
        z
          .object({
            scope: z.string().min(1),
            reason: z.string().min(1),
          })
          .strict(),
      )
      .default([]),
  })
  .strict()
  .superRefine((manifest, context) => {
    const seen = new Set<string>();
    for (const entry of [...manifest.components, ...manifest.utilities]) {
      if (seen.has(entry.id)) {
        context.addIssue({
          code: 'custom',
          path: ['components'],
          message: `Duplicate parity id "${entry.id}".`,
        });
      }
      seen.add(entry.id);
    }

    for (const extension of manifest.extensions) {
      if (seen.has(extension.id)) {
        context.addIssue({
          code: 'custom',
          path: ['extensions'],
          message: `Extension "${extension.id}" already exists in the Base UI snapshot.`,
        });
      }
    }
  });

export type ParityStatus = z.infer<typeof ParityStatus>;
export type ExcludedPart = z.infer<typeof ExcludedPart>;
export type ExcludedScenario = z.infer<typeof ExcludedScenario>;
export type ParityEntry = z.infer<typeof ParityEntry>;
export type ParityManifest = z.infer<typeof ParityManifest>;
