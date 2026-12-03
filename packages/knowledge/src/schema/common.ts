import { z } from 'zod';

export const RequirementLevel = z.enum(['must', 'should', 'may']);
export const RequirementSource = z.enum(['html', 'wai-aria', 'apg', 'wcag', 'kavo', 'optional']);

export const ComponentStatus = z.enum(['experimental', 'beta', 'stable', 'deprecated']);

export const ComponentCategory = z.enum([
  'action',
  'form',
  'selection',
  'overlay',
  'navigation',
  'feedback',
  'data-display',
  'layout',
]);

export const StandardReference = z.object({
  source: z.enum(['html', 'wai-aria', 'apg', 'wcag']),
  title: z.string().min(1),
  url: z.url(),
  version: z.string().min(1),
  reviewedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
});

export const BehaviorRule = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/u),
  description: z.string().min(1),
  source: RequirementSource,
  level: RequirementLevel,
  configurable: z.boolean().default(false),
  testIds: z.array(z.string().min(1)).default([]),
});

export const KeyboardRule = z.object({
  key: z.string().min(1),
  action: z.string().min(1),
  constraint: z.string().optional(),
});

export const StateMatrix = z.object({
  appearance: z.array(z.string().min(1)).min(1),
  interaction: z.array(z.string().min(1)).min(1),
  data: z.array(z.string().min(1)),
});

export const ManualAccessibilityCheck = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
  environment: z.string().min(1),
  reviewer: z.string().min(1),
  result: z.enum(['pass', 'fail']),
  notes: z.string().default(''),
  issues: z.array(z.string()).default([]),
});

export const VisualReview = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u),
  environment: z.string().min(1),
  reviewer: z.string().min(1),
  result: z.enum(['pass', 'fail']),
  themes: z.array(z.enum(['light', 'dark'])).default(['light', 'dark']),
  screenshots: z.array(z.string().min(1)).default([]),
  notes: z.string().default(''),
  issues: z.array(z.string()).default([]),
});

export const PartWaiver = z.object({
  part: z.string().min(1),
  reason: z.string().min(1),
});

export const Verification = z.object({
  storyFile: z.string().min(1),
  stories: z.array(z.string().min(1)).min(1),
  testFiles: z.array(z.string().min(1)).default([]),
  tests: z.array(z.string().min(1)).default([]),
  a11y: z.object({
    axe: z.boolean(),
    manual: z.array(ManualAccessibilityCheck).default([]),
  }),
  visual: z.boolean().default(false),
  visualReview: z.array(VisualReview).default([]),
  partWaivers: z.array(PartWaiver).default([]),
});

export const AnatomyPart = z.object({
  name: z.string().min(1),
  required: z.boolean(),
  description: z.string().min(1),
});

export const Identity = z.object({
  name: z.string().min(1),
  category: ComponentCategory,
  summary: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export const Intent = z.object({
  useWhen: z.array(z.string().min(1)).min(1),
  avoidWhen: z.array(z.string()).default([]),
  alternatives: z
    .array(
      z.object({
        id: z.string().min(1),
        reason: z.string().min(1),
        available: z.boolean().default(true),
      }),
    )
    .default([]),
});

export const Documentation = z.object({
  guide: z.string().min(1),
  examples: z.array(z.string()).default([]),
});

export const PatternIdentity = z.object({
  name: z.string().min(1),
  summary: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export type RequirementLevel = z.infer<typeof RequirementLevel>;
export type RequirementSource = z.infer<typeof RequirementSource>;
export type ComponentStatus = z.infer<typeof ComponentStatus>;
export type ComponentCategory = z.infer<typeof ComponentCategory>;
export type BehaviorRule = z.infer<typeof BehaviorRule>;
export type StateMatrix = z.infer<typeof StateMatrix>;
export type Verification = z.infer<typeof Verification>;
export type ManualAccessibilityCheck = z.infer<typeof ManualAccessibilityCheck>;
