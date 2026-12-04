# Consumer agent benchmark

This directory records the Wave 8 consumer experiment: the same small app and the same four tasks,
run by fresh agents under two conditions. Its job is to produce directional evidence about whether
Kavo's knowledge layer helps an agent compose better UI — not to prove a statistically significant
result.

## Conditions

| Condition   | What the agent gets                                                                           |
| ----------- | --------------------------------------------------------------------------------------------- |
| `knowledge` | The app, `KAVO_SKILL.md`, the installed CLI (`pnpm exec kavo`), and the example README.       |
| `package`   | The app, the example README and TypeScript types only. No skill, no CLI, no component guides. |

The task text is identical in both conditions. The app is the same commit; only the access to Kavo's
knowledge changes.

## Tasks

| id  | File                          | What the agent adds                                        |
| --- | ----------------------------- | ---------------------------------------------------------- |
| T1  | `tasks/t1-role-filter.md`     | Role filter combined with search, with filter clearing     |
| T2  | `tasks/t2-bulk-deactivate.md` | Page selection, a destructive bulk action and confirmation |
| T3  | `tasks/t3-profile-form.md`    | Required/format validation on the settings profile form    |
| T4  | `tasks/t4-invite-member.md`   | An invite dialog that validates and adds a member          |

## Run procedure

```bash
pnpm build
pnpm pack:verify
node scripts/bench-prepare.ts --task t1 --condition knowledge --id t1-knowledge
node scripts/bench-evaluate.ts --id t1-knowledge --task t1
```

1. `bench-prepare` copies `examples/console` into `.artifacts/bench/<id>`, points the overrides at
   the packed tarballs, writes `BRIEF.md`, and installs dependencies.
2. Dispatch one fresh subagent with `cwd` set to `.artifacts/bench/<id>` and a single instruction:
   read `BRIEF.md`, implement the task, run `pnpm typecheck` and `pnpm test`, and report what it did.
   One turn, no follow-up messages.
3. `bench-evaluate` checks that the agent did not edit dependency files, copies the hidden
   acceptance test into `bench/acceptance/`, runs it, runs typecheck/build, and records diff signals
   and a patch.
4. A separate reviewer agent reads only `diff.patch`, the acceptance result and the task contract
   (never the condition) and scores the work 1–5 on five dimensions.
5. Results land in `docs/benchmarks/results/`; the report is
   `docs/benchmarks/2026-12-04-consumer-first.zh.md`.

## Rules the agent receives

- Work only inside the run directory.
- Do not install packages or edit `package.json`, `pnpm-workspace.yaml` or `pnpm-lock.yaml`.
- Use the existing Kavo components; do not add a second UI library.
- Keep the base app's behavior working; `pnpm typecheck` and `pnpm test` must pass.
- Run no network requests.

## Signals

- Acceptance test pass/fail (behavioral contract).
- Typecheck and production build pass/fail.
- Added lines that import `@kavo-ui/react`, hand-roll native controls, use raw colors, raw `px`
  values or inline styles.
- Blind reviewer score (1–5) for component reuse, composition fit, visual consistency, accessibility
  semantics and code clarity.

## Limitations

- The run directory lives inside the repository, so a determined agent could read the repo's docs.
  The brief forbids it and review checks the patch, but this is not a hard sandbox. The report states
  the limitation.
- Four tasks are a pilot. Differences are directional, not statistical.
- The acceptance tests are written by the Kavo maintainer against the same contract the agent sees;
  they test behavior through accessible roles and labels, not implementation details.

## Acceptance tests

They live in `acceptance/` and are copied into the run only at evaluation time. They import
`../../src/App`, so in the run they resolve to `bench/acceptance/../../src/App`.
