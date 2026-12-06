# Token pipeline (ADR 0003)

- Date: 2026-12-05
- Status: Accepted
- Affected packages: `@kavo-ui/tokens`; consumer surfaces `@kavo-ui/react` styles and the packed tarball
- Sources: `packages/tokens/tokens/*.tokens.json` (DTCG draft)

## 1. Problem

The token package ships four JSON files that look hand-written, so two questions keep coming back:

1. Are token values hard-coded instead of derived from a smaller source?
2. Would Style Dictionary be a more elegant way to maintain and generate them?

The files are already DTCG sources, not generated output. The generated artifacts (`dist/*`) are
gitignored and rebuilt by `packages/tokens/scripts/lib`. What is genuinely in-house is the
**compiler**: flattening, alias resolution, per-type CSS formatting, layered output, theme pairing,
the Tailwind adapter and the typed `tokens.json` bridge. That compiler was about 460 lines before
this change. Evaluating
Style Dictionary is therefore a compiler question, not an authoring-format question.

Three rough edges were real:

- Pure aliases were expanded to literals in CSS (`--kavo-button-radius: 0.5rem`), so overriding
  `--kavo-radius-md` at runtime never reached the button, and a component token referencing a
  semantic color would not follow the theme.
- The Tailwind adapter was a hard-coded 20-color map in code. A renamed token silently dropped a
  Tailwind variable because the renderer skipped missing paths.
- Values were formatted but not validated: `"2 px"` or a duration of `"120"` passed the build.
  `format.ts` was also at 280 effective lines against the repository lint cap of 300.

## 2. Decision

Keep the DTCG sources and the in-repo compiler, and close the three gaps:

1. **Emit references.** A token whose value is a pure DTCG reference is emitted as
   `var(--kavo-<target>)`; `tokens.json` keeps the resolved value and adds `reference` /
   `darkReference` metadata. Theme scopes re-declare semantic tokens and alias-bearing component
   tokens, so a subtree theme resolves component aliases against that subtree. The split theme
   files (`light.css`, `dark.css`) remain override files that require `tokens.css` for primitives
   and component tokens.
2. **Generate the Tailwind adapter from the token source.** Exposed variables are declared on the
   token as `$extensions.kavo.tailwind`; the build rejects malformed or duplicate names and emits
   `@theme inline`. `--color-danger-foreground` now points at `color.text-on-danger` (identical
   resolved color today, correct target if the two diverge later).
3. **Validate value shapes.** `color`, `dimension`, `duration`, `fontWeight`, `number`,
   `fontFamily`, `cubicBezier` and `shadow` are checked at build time with token-path errors; an
   unknown type fails instead of silently stringifying.
4. Split the formatter into `types`, `value`, `artifacts` and `tailwind` modules so each stays well
   under the lint cap, and read the package version from `package.json` instead of a literal.

No dependency is added. `culori` was already a devDependency and now also validates token colors at
build time.

## 3. Rejected options

### 3.1 Style Dictionary 5.8

Style Dictionary is DTCG-native in v5 and is the standard choice for multi-platform token builds.
It was rejected for this repository, not in general:

| Dimension             | In-repo compiler                          | Style Dictionary 5.8                                                                                                                                          |
| --------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Source format         | DTCG JSON                                 | DTCG JSON                                                                                                                                                     |
| What it replaces      | about 200 lines of flatten/resolve/format | same, via transforms                                                                                                                                          |
| Kavo-specific outputs | already implemented                       | still needs 5 custom formats: layered `tokens.css` with both theme blocks, `light.css`, `dark.css`, `tailwind.css`, `tokens.json` + `index.js` + `index.d.ts` |
| Theme pairing         | one build                                 | two instances plus merge orchestration for `darkValue`/`darkReference`                                                                                        |
| Multi-platform        | not needed                                | its main strength, unused here                                                                                                                                |
| Dependencies          | none added                                | 13 direct dependencies including `prettier`, `colorjs.io`, `tinycolor2`, `memfs`, `zip.js` (about 4.4 MB, 725 files)                                          |
| Output stability      | stable ordering                           | `duration` becomes seconds (`120ms` → `0.12s`), font-family quoting and shadow formatting change, ordering changes; every artifact baseline must be redone    |
| Validation            | type/format checks + WCAG contrast suite  | structural warnings only, no contrast                                                                                                                         |

The repository deliberately targets native CSS + CSS variables + cascade layers only (ADR 0001:
no SCSS, no component dependency on Tailwind, no Figma source of truth). With no second platform,
Style Dictionary would mostly replace code that is small, deterministic, tested and full of
repository-specific error messages, while adding a dependency tree that conflicts with the
"no Prettier/ESLint dependencies" tooling rule.

### 3.2 Keep emitting literals only

Rejected. It duplicates values across layers and makes runtime overrides of primitives inert, which
is the opposite of what CSS variables are for.

### 3.3 A separate `tailwind.map.json`

Rejected. The mapping should move with the token when it is renamed; `$extensions` is the DTCG
extension point and survives tool round-trips.

### 3.4 `var(--x, fallback)` fallbacks

Rejected. The split theme files already require `tokens.css`; fallbacks would duplicate literals and
hide a missing import instead of failing loudly.

## 4. Consequences

- Component CSS still uses `var(--kavo-*)`; computed colors do not change. The browser style
  contract and the contrast suite keep their assertions.
- Consumers that override a primitive now see the change propagate to semantic and component
  tokens. This is intentional and is called out in `docs/design/foundations.md`.
- `tokens.json` and `index.d.ts` gain optional `reference`, `darkReference` and `tailwind` fields;
  `value`/`darkValue` stay resolved. This is additive.
- A token rename that breaks an alias or a Tailwind mapping now fails the build instead of leaving a
  dangling `var()` or a silently missing utility.
- The style contract still reads the token sources directly; it intentionally does not depend on the
  generated `dist` so a stale build cannot make the contract pass.

## 5. When to revisit

Adopt a standard compiler when one of these becomes true:

- a second output platform is required (Figma/Tokens Studio round-trip, iOS/Android, SCSS, docs
  tables);
- the token set grows far beyond the current 241 emitted tokens and the in-house transforms become a
  maintenance burden;
- token authorship moves to external contributors who expect a standard toolchain;
- more than two themes are needed and theme orchestration grows beyond one light/dark pair;
- the workflow needs Tokens Studio-specific transforms (`@tokens-studio/sd-transforms`).

The first step in that case is a parity harness: build the current artifacts, run Style Dictionary
beside them, and diff by variable name and resolved value before switching anything.
