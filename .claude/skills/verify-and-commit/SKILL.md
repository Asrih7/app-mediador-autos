---
name: verify-and-commit
description: Verification and commit workflow for mnv-autos-ng. Use when finishing a feature, fixing lint or @nx/enforce-module-boundaries errors, verifying changes before opening a merge request / PR, or creating a git commit. Covers Prettier, affected ESLint, Nx module-boundary and entry-point rules, affected Vitest suites, and commitlint (Conventional Commits) message format.
---

# Verify and commit

Run these steps in order. Do not commit until steps 1–3 pass for the code you changed.

## 0. Pick the comparison base

`nx affected` and `nx format` compare against a base branch. `nx.json` sets `defaultBase: origin/environment/test`, so that is the default when no `--base` is given. `master` is stale (local `master` is the "Initial commit", and `origin/master` differs from current work in hundreds of files): with `--base=master`, every project counts as affected and every file counts as changed. If `origin/environment/test` is not fetched, `nx format` silently falls back to all files, so fetch first.

Be explicit anyway, using the branch the merge request targets, fetched fresh:

```bash
git fetch origin
BASE=origin/environment/test   # or origin/develop: whichever branch the MR will target
npx nx show projects --affected --base=$BASE   # sanity check: should list only what you touched
```

The commands below use `$BASE`. Use `--base=master` only if `master` really is the MR target and it is up to date.

## 1. Format & Lint Check

```bash
npx nx format:check --base=$BASE      # only files changed vs BASE
npx nx format:write --base=$BASE      # fix those files if the check fails
npx nx affected -t lint --base=$BASE
```

- `npm run format:check` and `npm run format` run `nx format` without flags, so with `defaultBase: origin/environment/test` they cover only files changed vs that branch. Only `nx format:write --all` (or `npx prettier --write .`) touches the whole workspace. **Do not do that as part of a feature commit.** Today about 290 files fail Prettier across the workspace: roughly 130 have real style drift and the rest fail only on line endings, because `core.autocrlf=true` checks files out with CRLF and Prettier expects LF. A full format would put hundreds of unrelated files in your diff. If you want a repo-wide format, make it a separate `style:` commit.
- Prettier config (`.prettierrc`): tabs, single quotes, no trailing commas, printWidth 120, tabWidth 2, bracketSpacing.
- Lint includes the Angular rules from each lib's `eslint.config.mjs`. Component selectors must be `lib-kebab-case` and directive selectors `libCamelCase` in libs (`app-` prefix in the app). Lint fixes go in source code: do not add `eslint-disable` comments or relax rules.

## 1b. Design-system guard (Helvetia only)

Helvetia is the only design system. Added lines must not reintroduce the legacy one:

```bash
git diff $BASE...HEAD -U0 -- . ':!package-lock.json' ':!CHANGELOG.md' ':!.claude/skills/angular-helvetia-ui/references/legacy-map.md' \
  | grep -nE '^\+([^+].*)?(<[b]al-|@[b]aloise|--[b]al-|\([b]al[A-Z]|\b[B]al[A-Z][a-z]+|[B]aloise)'
```

It must print nothing. If it prints a hit, replace it using `.claude/skills/angular-helvetia-ui/references/legacy-map.md`. Package-lock and CHANGELOG are excluded because they record history and the transitive peer of `@archit-lib-helvetiang/ui`.

## 2. Resolve Module Boundary & Buildable Lib Errors

The root `eslint.config.mjs` applies `@nx/enforce-module-boundaries` with `enforceBuildableLibDependency: true` and these tag constraints:

| Source tag       | May depend on              |
| ---------------- | -------------------------- |
| `scope:app`      | features, core, shared, ui |
| `scope:features` | data, ui, shared, core     |
| `scope:core`     | shared, data               |
| `scope:data`     | shared                     |
| `scope:ui`       | shared                     |
| `scope:shared`   | shared                     |

- **Never use relative imports (`../../`) across library boundaries.** Always import through the `@mnv-autos/*` path aliases in `tsconfig.base.json`: `@mnv-autos/core`, `@mnv-autos/data`, `@mnv-autos/shared`, `@mnv-autos/ui`, `@mnv-autos/features`, `@mnv-autos/features/<entry>`. Relative imports are fine _inside_ one library. The `@nx/angular:ng-packagr-lite` target default in `nx.json` exists so libs can later become buildable, but no lib has a `build` target yet. Cross-lib relative imports are already lint errors, and they would break buildable libs.
- **Import only from a lib's public API** (`src/index.ts` or the entry point's `index.ts`), never from deep paths like `@mnv-autos/data/src/lib/...`. If something you need isn't exported, add it to the relevant `index.ts`.
- **Secondary entry points** (`@mnv-autos/features/*`) must expose their public API through `index.ts` and include an `ng-package.json`. The existing ones live in `libs/features/src/lib/<entry>/` with `{ "lib": { "entryFile": "index.ts" } }`. A new entry point needs all three:
  1. `libs/features/src/lib/<entry>/index.ts`
  2. `libs/features/src/lib/<entry>/ng-package.json`
  3. A path alias `"@mnv-autos/features/<entry>": ["libs/features/src/lib/<entry>/index.ts"]` in `tsconfig.base.json`, then the lazy route in `apps/mnv-autos-ng/src/app/app.routes.ts`.
- If `@nx/enforce-module-boundaries` fails (for example `ui` or `data` trying to import from `core` or `features`), move the shared type, model, or token into `libs/shared` instead of weakening ESLint rules. Export it from `libs/shared/src/index.ts` and update both the producer and the consumer to import it from `@mnv-autos/shared`. If the failing import is a whole component or service, the dependency direction is wrong. Pass the data in through `input()`, `output()` or an injection token from `shared` instead. Never edit `depConstraints`, retag projects, or add `allow` entries to get lint to pass.

## 3. Affected Unit Tests

```bash
npx nx affected -t test --base=$BASE
npx nx test <project> -- src/path/to/file.spec.ts   # re-run one failing spec while fixing it
```

- Confirm that every Vitest suite passes. The test target is inferred from each project's `vite.config.mts` / `vitest.config.ts`, and test results are not cached (`cache: false`), so they always run fresh.
- If changes to a shared lib (`shared`, `data`, `core`) make other projects affected, their failures count too.
- Do not rely on the husky `pre-push` hook as a safety net. It runs `--projects=tag:lib`, but every project is tagged `scope:*`, so it currently matches nothing.

## 4. Conventional Commit Check

The husky `commit-msg` hook runs commitlint with `@commitlint/config-conventional` (`commitlint.config.js`; merge commits are ignored). Format the message as `type(scope): subject`, for example `feat(vehiculos): ...`, `fix(data): ...`, `refactor(ui): ...`, `test(core): ...`, so the hook passes on the first try.

- **Types:** `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`, `perf`, `build`, `ci`, `revert`. Not `feature`, `bugfix`, `update`, or a capitalized `Feat`.
- **Scope** (optional, lowercase): a wizard step (`tu-cliente`, `vehiculos`, `conductores`, `primas-y-coberturas`, `produccion`, `simulacion`) or a project (`core`, `data`, `ui`, `shared`, `features`, `app`).
- **Subject:** must not start with a capital letter, must not end with a period. Subjects may be in Spanish, as in the existing history.
- **Length limit (hard rule):** every line of the message must be **100 characters or fewer**: the header (`type(scope): subject`), each body line, and each footer line. commitlint's `body-max-line-length` and `header-max-length` reject longer lines, and the commit fails. Before committing, check that no line exceeds 100 characters. Keep body bullets short, and wrap long ones onto a second line. A blank line goes between the header and the body.
- Checked against this repo's commitlint:
  - ✅ `feat(vehiculos): añade búsqueda por bastidor`
  - ❌ `fix: Corrige el mapper` (subject is sentence-case)
  - ❌ `docs: guías de Claude Code.` (ends with a period)
  - ❌ `Nueva lógica para escenarios` (no type)
- Check a message before committing: `echo "feat(data): ..." | npx --no-install commitlint`.
- Stage only the files you meant to change (`git add <paths>`, not `git add -A`). Never bypass the hooks with `--no-verify`. If a hook fails, fix the problem and create a new commit.
