import { z } from 'zod';
import {
  AnatomyPart,
  BehaviorRule,
  ComponentCategory,
  ComponentStatus,
  Documentation,
  Identity,
  Intent,
  KeyboardRule,
  StandardReference,
  StateMatrix,
  Verification,
} from './common';

export const ComponentManifest = z
  .object({
    $schema: z.string().min(1),
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
    kind: z.literal('component'),
    version: z.string().min(1),
    status: ComponentStatus,
    identity: Identity,
    intent: Intent,
    implementation: z.object({
      package: z.string().min(1),
      export: z.string().min(1),
      primitive: z.string().optional(),
      source: z.string().min(1),
    }),
    anatomy: z.array(AnatomyPart).min(1),
    behavior: z.array(BehaviorRule).min(1),
    states: StateMatrix,
    accessibility: z.object({
      pattern: z.string().min(1),
      standards: z.array(StandardReference).min(1),
      requiresAccessibleName: z.boolean(),
      requiresDescription: z.boolean().default(false),
      focusManagement: z.boolean(),
      keyboard: z.array(KeyboardRule).default([]),
      notes: z.array(z.string()).default([]),
    }),
    design: z.object({
      tokens: z.array(z.string()).default([]),
      dataAttributes: z.array(z.string()).default([]),
    }),
    relationships: z
      .object({
        related: z.array(z.string()).default([]),
        composedWith: z.array(z.string()).default([]),
      })
      .default({ related: [], composedWith: [] }),
    documentation: Documentation,
    verification: Verification,
  })
  .strict();

export type ComponentManifest = z.infer<typeof ComponentManifest>;

export const ComponentCategoryValues = ComponentCategory.options;
