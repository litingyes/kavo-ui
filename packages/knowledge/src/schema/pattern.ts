import { z } from 'zod';
import {
  BehaviorRule,
  ComponentStatus,
  Documentation,
  Intent,
  PatternIdentity,
  Verification,
} from './common';

export const PatternManifest = z
  .object({
    $schema: z.string().min(1),
    id: z.string().regex(/^[a-z0-9]+(?:[/-][a-z0-9]+)*$/u),
    kind: z.literal('pattern'),
    version: z.string().min(1),
    status: ComponentStatus,
    identity: PatternIdentity,
    intent: Intent,
    requirements: z.object({
      components: z.array(z.string().min(1)).min(1),
      tokens: z.array(z.string()).default([]),
    }),
    structure: z
      .array(
        z.object({
          part: z.string().min(1),
          description: z.string().min(1),
        }),
      )
      .min(1),
    behaviors: z.array(BehaviorRule).default([]),
    responsive: z.record(z.string(), z.string()).default({}),
    constraints: z.array(z.string()).default([]),
    documentation: Documentation,
    verification: Verification,
  })
  .strict();

export type PatternManifest = z.infer<typeof PatternManifest>;
