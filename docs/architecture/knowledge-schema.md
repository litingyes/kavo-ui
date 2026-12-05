# Component Knowledge Schema v0.1

## 1. Why a schema is needed

The problem with conventional component libraries is that the runtime implementation, docs, examples
and tests are each written separately, and after long-term maintenance they contradict each other.
An agent that reads one of them often gets stale or one-sided information.

Kavo's approach is:

- **manifest**: machine-readable structured knowledge, carrying intent, constraints, states and
  verification.
- **guide.mdx**: human-readable explanation, composition and anti-patterns.
- **TypeScript source**: the single source of truth for the API.
- **stories + tests + manual evidence**: executable verification.

The manifest does not hand-write the API; `react-docgen-typescript` extracts the API from source and
merges it into `knowledge.json`.

## 2. Technical choices

- Use **Zod 4** as the TypeScript authoring layer.
- Use `z.toJSONSchema(..., { target: 'draft-2020-12' })` to generate language-neutral JSON Schema.
- Commit `packages/knowledge/schema/{component,pattern}.schema.json`.
- Validate manifests with Zod; tests then validate the same manifests with Ajv against the generated
  JSON Schema, proving the contract is actually usable.
- CI checks that the generated schema has no drift.

## 3. Component manifest fields

| Field                                | Notes                                                                         |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| `$schema`                            | local schema path, for editor validation                                      |
| `id` / `kind` / `version` / `status` | component identity and lifecycle                                              |
| `identity`                           | name, category, summary, tags                                                 |
| `intent`                             | useWhen, avoidWhen, alternatives (including `available`)                      |
| `implementation`                     | package, export, primitive, source                                            |
| `anatomy`                            | parts, whether required, responsibility                                       |
| `behavior`                           | id, description, source, level, configurability, testIds                      |
| `states`                             | the appearance / interaction / data axes                                      |
| `accessibility`                      | pattern, standards, name/description/focus requirements, keyboard, notes      |
| `design`                             | tokens, data attributes                                                       |
| `relationships`                      | related, composedWith                                                         |
| `documentation`                      | guide, examples                                                               |
| `verification`                       | storyFile, stories, testFiles, tests, a11y, visual, visualReview, partWaivers |

### Behavior level and source

- `level`: `must` / `should` / `may`.
- `source`: `html`, `wai-aria`, `apg`, `wcag`, `kavo`, `optional`.

`source` matters: it separates "what a standard explicitly requires" from "a Kavo product choice".
For example whether Escape closes, or whether outside press closes, should not be mislabeled as a
WCAG mandate.

### Evidence fields

`verification.a11y.manual` is an array of evidence objects:

```json
{
  "date": "2026-12-01",
  "environment": "macOS 26, Safari 26, VoiceOver",
  "reviewer": "Liting",
  "result": "pass",
  "notes": "Focus enters title, Escape closes, focus returns to trigger.",
  "issues": []
}
```

Without `pass` evidence a component cannot be marked stable.

## 4. Pattern manifest

A pattern describes "how to do something", not the capabilities of a single component:

- `requirements.components`: the component ids it depends on.
- `structure`: the parts that make up the page/interaction.
- `behaviors`: the interaction rules.
- `responsive`: desktop/mobile strategy.
- `constraints`: limits that must be respected.

This round only builds `confirmation`, to prove the Pattern layer; Settings Form / CRUD is left to
the next stage.

## 5. Quality gates

| Level        | Requirements                                                                                                                                          |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| experimental | schema passes; source/guide exist                                                                                                                     |
| beta         | story file and exports exist; at least one test file; axe enabled; `visual: true`; every anatomy part has a story; every `must` behavior has a testId |
| stable       | beta + a passing model visual review (`visualReview`) + a passing manual VoiceOver review + every behavior traceable                                  |

`kavo validate --trace` scans `verification.testFiles` and checks that every testId really appears;
it also checks that every `anatomy` part is rendered in the story file (`story.part-missing`), with
waivers recorded in `verification.partWaivers`. `verification.visualReview` stores model screenshot
review records, in the format described in `docs/quality/delivery-standard.md`. Test naming
convention:

```ts
it('dialog.escape-to-close: closes on Escape', ...)
```

## 6. Data flow

```text
component.json + guide.mdx + examples
           │
           ├── Zod validation
           ├── guide stripped of the Storybook wrapper + example source → docs
           ├── react-docgen-typescript extracts the API
           ▼
   knowledge.json (components + patterns + paths + api + docs)
           │
           ├── kavo list / search / inspect (prints guide/recipe and examples by default)
           ├── Storybook docs
           ├── kavo validate --trace
           └── future MCP / Registry metadata
```

`docs` is a generated field: `guide` holds the Markdown body with the `@storybook/addon-docs` import
and `<Meta />` stripped, and `examples` holds the manifest-relative path and the source. This way
the installed knowledge package does not depend on repository paths, and both `kavo inspect` and
`--json` can return readable content directly. `docs` is an additive field, so the bundle's
`schemaVersion` stays `0.1.0`; versioning and compatibility strategy are left to the release wave.

## 7. Design boundaries

- The manifest does not carry long-form explanation; tutorials, rationale and code examples go in
  the guide.
- The manifest does not duplicate TypeScript types; the API is generated from source.
- Do not add fields the schema cannot verify; a new field should map to a CLI check, doc rendering
  or a future MCP response.
- Do not treat APG as a mandatory standard; the standard source must be labeled clearly.
