---
name: mr-review
description: Review and prepare GitLab merge requests (MRs) for mnv-autos-ng on gitlab.caser.local. Use when the user asks to review, audit or pre-review the current branch before opening an MR against environment/test; to create or open an MR (glab mr create) with a Conventional Commit title and Spanish description; to post a reviewer handoff note or review comments on an MR (glab mr note); or to review a teammate's MR by IID (glab mr view / glab mr diff). Checks Nx module boundaries and @mnv-autos/* path aliases, Angular 22 zoneless/signals usage, bidirectional gestion-proyecto mappers (engine and reverse) and signal stores, wizard routes and guards (wizardGuard, precotización), Transloco i18n keys in es.json/en.json, Vitest specs, and back-merge conflict resolutions in shared files. All GitLab content is written in Spanish. Distinct from the built-in /code-review.
---

# MR review for mnv-autos-ng (GitLab, `environment/test` flow)

## Language rule (critical)

- These instructions and your terminal reasoning are in **English**.
- **Everything that ends up in GitLab is written in clear, professional Spanish**: MR titles, MR descriptions, the author handoff note, and reviewer notes. Findings you show the user in chat use the same Spanish format, so they can be posted unchanged.
- Use the project's domain terms: `cliente`, `tomador`, `vehículos`, `conductores`, `primas y coberturas`, `producción`, `simulación`, `precotización`, `cotización`, `derogación`, `contratación`, `proyecto recuperado`.

## Guardrails

- **No recursive invocation.** Do not invoke `mr-review` (or `/code-review`) from inside this skill. If you spawn sub-agents (for example one per checklist section), tell them explicitly: "Do not invoke any skill; read files and report findings only." Sub-agents never post to GitLab or create MRs.
- **Never post to GitLab or create an MR without explicit user confirmation** of the final Spanish text. Show the text first. Use `--dry-run` to preview the exact `glab` call.
- **Never switch the user's branch** to review someone else's MR. The working tree often has uncommitted work. Diff remote refs, or use a separate `git worktree` if the user asks for local checks.
- Formatting, lint, commit-message and module-boundary _fix_ procedures live in the `verify-and-commit` skill. Point the author there instead of restating them.
- Detailed examples, greps and snippets: [references/architecture-checklist.md](references/architecture-checklist.md).

## 1. Branching model and context gathering

All feature/fix/refactor branches are created from and merged into **`origin/environment/test`**, never `master` (local `master` is stale). Authors regularly back-merge `origin/environment/test` into their branch.

```bash
git fetch origin environment/test                       # skip only if there is no network; say so in the report
git status --short                                      # uncommitted work is NOT part of the MR
git log --oneline --first-parent --no-merges origin/environment/test..HEAD   # the author's own commits
git log --oneline --merges origin/environment/test..HEAD                     # back-merges to inspect
git diff --stat origin/environment/test...HEAD          # three-dot: changes since the latest merge-base
git diff origin/environment/test...HEAD
```

- Review the three-dot diff. If `git status` shows uncommitted or unpushed changes, tell the user they will not be in the MR until committed and pushed, and review them separately only if asked (`git diff HEAD`).
- **Back-merge rule:** do not critique code that arrived only by merging `origin/environment/test`. The single exception: check that conflict resolutions in shared files did not drop or overwrite a colleague's additions. Shared hot spots:
  - `apps/mnv-autos-ng/src/assets/i18n/es.json`, `en.json`
  - `apps/mnv-autos-ng/src/app/app.routes.ts`, `libs/features/src/lib/produccion/produccion.routes.ts`
  - `libs/data/src/lib/mappers/gestion-proyecto-engine/gestion-proyecto.mapper.ts`
  - barrel files: `libs/*/src/index.ts`, `libs/features/src/lib/*/index.ts`
- For each back-merge commit, inspect how the conflicts were resolved:
  ```bash
  git show --remerge-diff <merge-sha> -- apps/mnv-autos-ng/src/assets/i18n libs/*/src/index.ts apps/mnv-autos-ng/src/app/app.routes.ts
  ```
  Lines removed in the remerge diff that came from `environment/test` are the losses to flag. Also run the i18n "dropped keys" check from the reference file.

## 2. Automated checks (do not hand-check Prettier or ESLint)

```bash
npx nx affected -t lint,test --base=origin/environment/test
npx nx format:check --base=origin/environment/test     # only files changed vs base
```

- Do not run `nx format:check --all`. About 290 files already fail it workspace-wide (CRLF and old drift), so the output says nothing about the branch. Plain `npm run format:check` is branch-scoped (`nx.json` sets `defaultBase: origin/environment/test`), but keep passing `--base` explicitly.
- Do not nitpick style that Prettier owns (tabs, single quotes, no trailing commas, width 120). Report a failing check as one finding and point to `verify-and-commit`.
- Before blaming the author for a failing test or lint error, check whether it also fails on `origin/environment/test` (for example `git stash -u`, or a worktree on the base). Report pre-existing failures separately, as "fallos preexistentes", not as findings. On Windows, Vitest can fail to resolve `@mnv-autos/*` aliases (the module comes back empty or "No test suite found"). That is an environment problem, not a finding.

## 3. Domain and architecture checklist (in priority order)

Review only lines the author changed (plus the conflict-resolution exception). Every finding needs a `[archivo:línea]` reference and a concrete fix.

1. **Nx module boundaries and imports**
   Allowed (`eslint.config.mjs`, tags `scope:*`): `app → features, core, shared, ui`; `features → data, ui, shared, core`; `core → shared, data`; `data → shared`; `ui → shared`; `shared → shared`.
   - Cross-lib imports must use the aliases `@mnv-autos/{core,data,shared,ui,features}` or `@mnv-autos/features/{shell,tu-cliente,vehiculos,conductores,primas-y-coberturas,produccion,simulacion}`. Flag relative cross-lib paths (`../../../shared/src/...`) and deep imports (`@mnv-autos/data/src/lib/...`).
   - Flag one `features` entry point reaching into another's internals (`../vehiculos/components/...`). Shared pieces belong in `ui`, `shared`, or the entry point's `index.ts`.
   - New public symbols must be exported from the right barrel `index.ts`.
   - A new entry point needs `index.ts`, `ng-package.json`, a `tsconfig.base.json` alias, and a lazy route.
2. **Angular 22 zoneless and signals**
   - The app uses `provideZonelessChangeDetection()`. Flag plain-field mutation inside `subscribe`, `setTimeout`, promises or DOM callbacks that the view depends on, and any `NgZone`, `detectChanges()`, `fakeAsync` or `tick` workaround.
   - Flag `@Input`/`@Output`/`EventEmitter`, `*ngIf`/`*ngFor`, and constructor injection in new code. Use `input()`, `output()`, `model()`, `computed()`, `inject()` and `@if`/`@for` with a meaningful `track`.
   - Flag `effect()` used to copy one signal into another (use `computed()` or `linkedSignal()`), and effects that write signals without a clear reason.
   - Flag new `BehaviorSubject`/RxJS page state where an `IPageStore<T>` signal store (`state`, `isComplete`, `updateData`, `clear`) belongs. RxJS stays fine for HTTP streams.
   - Missing `OnPush` is **Menor** only. The codebase rarely sets it, and zoneless already limits checks.
3. **Bidirectional mappers and store sync** (`libs/data/src/lib`)
   - A field added or changed in a DTO, domain model or page store must be handled in **both** `mappers/gestion-proyecto-engine/` (forward: `gestion-proyecto.mapper.ts`, `request-base.engine.ts`, `blocks/*.mapper.ts`) **and** `mappers/gestion-proyecto-reverse/` (`proyecto-recuperado.mapper.ts`, `recovery-target.resolver.ts`, `blocks/`). A one-sided change silently loses data when a project is recovered. That is **Crítico**.
   - `GlobalInsuranceStore`: the completion chain (`isClienteComplete → isVehiculoComplete → …`), the `sessionStorage` snapshot (`FLOW_STORAGE_KEY`) and its restore, and the `COTIZACION`/`SIMULACION` modes must all include the new state. Check `clear()` resets it.
   - Field defaults, visibility and required rules must come from `ConfiguracionTransversalStore` (`idCampo`, `visible`, `obligatorio`, `valorPorDefecto`, `valoresPosibles`), not hardcoded.
   - Flag new or changed entries in `TEMP_MOCKS` (defined in `gestion-proyecto.mapper.ts`, imported by block mappers and `primas-y-coberturas.mapper.ts`), new uses of it, and new `*_MOCK` placeholders in services (for example `POLIZA_ANTERIOR_MOCK`) that lack a tracking comment (ticket or TODO with owner).
4. **Routing and wizard guards**
   - New routes need `HeOCPSSOAuthGuardService` (directly, or inherited through the shell). Wizard steps also need `wizardGuard`.
   - New steps must be registered in `WIZARD_STEPS` and the access rules of `InsuranceFlowService` (`libs/core/src/lib/navigation`). The precotización bypass (`isPrecotizacion`) must still behave as intended. Children of `produccion` go in `PRODUCCION_ROUTES` and respect `produccion.guard.ts`.
5. **i18n and domain language**
   - Template and user-facing TS strings must use Transloco keys, not hardcoded Spanish or English.
   - Every new key goes in both `es.json` (default) and `en.json`, with the same nesting. Run the parity snippet from the reference file and report only gaps the branch introduced.
6. **Testing (Vitest + AnalogJS)**
   - New store logic, mappers (both directions), guards, validators and services need `.spec.ts` coverage. Changed behavior needs updated specs.
   - Use the Vitest globals (`describe`, `it`, `expect`, `vi.fn()`). Explicit `import { describe, … } from 'vitest'` is redundant (Menor). Reuse the mocks in `libs/shared/src/lib/mocks`. No `fakeAsync`; use `await fixture.whenStable()`.

7. **Design system (Helvetia only)**
   - Run `git diff $BASE...HEAD -U0 -- . ':!package-lock.json' ':!CHANGELOG.md' ':!.claude/skills/angular-helvetia-ui/references/legacy-map.md' | grep -nE '^\+([^+].*)?(<[b]al-|@[b]aloise|--[b]al-|\([b]al[A-Z]|\b[B]al[A-Z][a-z]+|[B]aloise)'`. Any hit is **Crítico**: legacy design-system syntax. The replacement is in `.claude/skills/angular-helvetia-ui/references/legacy-map.md`.
   - New UI uses `ds-*` components from `@helvetia-design/angular`, `(ds*)` events, icons from `@helvetia-design/assets`, `--ds-*` tokens and Helvetia utility classes with the short spacing names (`mb-base`, `px-lg`, `gap-sm`). Long spacing names (`normal`, `small`, `large`…) in new lines are **Menor**.
   - Optional form controls need `[required]="false"`. `dsInput` / `dsChange` can emit `null`.

**Severity guide**

- **Crítico (Bloqueante antes de fusionar):** boundary or lint errors, tests or build broken by the branch, mapper drift between the two directions, a colleague's keys, routes or exports dropped in a conflict resolution, an unguarded route, secrets or real personal data in code or mocks.
- **Importante (Recomendado corregir):** a missing `es`/`en` key, hardcoded UI text, missing specs for new logic, untracked `TEMP_MOCKS`, zoneless-unsafe state, config rules bypassed.
- **Menor / Sugerencia (Opcional):** naming, small simplifications, `OnPush`, redundant imports.

## 4. Mode A: author pre-review and MR handoff (default for the current branch)

1. Run sections 1–3 against `origin/environment/test`. Report findings to the user in chat, in the Spanish format of section 6, **Crítico and Importante first**, so they can fix them before teammates see the branch. Wait while they fix, then re-check.
2. When the branch is clean, or the user asks to open or prepare the MR:
   - Check for an existing MR: `glab mr view` (no argument means the current branch).
   - If there is none, draft a **Spanish** MR title and description. The title follows Conventional Commits, max 100 chars, lowercase subject, no final period. Example: `feat(produccion): añade pantalla de datos de contratación`. Take the ticket from the branch name (for example `feature/GDCARTPROY_14789_...` gives `GDCARTPROY-14789`). Show both to the user, then on confirmation:
     ```bash
     node .claude/skills/mr-review/scripts/gitlab-mr.mjs create --title "<título>" --file tmp/mr-review/descripcion.md [--draft]
     ```
     `--target` defaults to `environment/test`. The source branch must already be pushed.
   - Draft the handoff note (template below), show it, and on confirmation:
     ```bash
     node .claude/skills/mr-review/scripts/gitlab-mr.mjs note --file tmp/mr-review/nota.md [--mr <iid>]
     ```
3. Write bodies with the Write tool to `tmp/mr-review/*.md` (`tmp/` is gitignored). `--file` is more reliable than piping on Windows, because the shell never touches the text.

**MR description template (Spanish):**

```markdown
## Descripción

<Qué aporta la MR y por qué, 2–4 frases. Ticket: GDCARTPROY-XXXXX>

## Cambios principales

- <cambio agrupado por paso del wizard o librería>

## Cómo probar

1. <pasos funcionales, p. ej. flujo de cotización hasta producción>

## Checklist

- [ ] `npx nx affected -t lint,test --base=origin/environment/test` en verde
- [ ] Claves i18n añadidas en `es.json` y `en.json`
- [ ] Mappers `gestion-proyecto-engine` / `gestion-proyecto-reverse` sincronizados (si aplica)
```

**Handoff note template (Spanish):**

```markdown
## 🤖 Resumen de Pre-Revisión para el Revisor

### Resumen de cambios

<Qué cambia y por qué, por paso del wizard o librería.>

### Verificaciones técnicas y de arquitectura

- **Límites Nx e imports:** <resultado>
- **Mappers bidireccionales y stores:** <resultado o "no aplica">
- **Signals / zoneless:** <resultado>
- **i18n (`es.json` / `en.json`):** <resultado>
- **`nx affected -t lint,test --base=origin/environment/test`:** <resultado; citar fallos preexistentes si los hay>

### Puntos de atención para revisión humana

- <reglas de negocio, casos límite, resoluciones de conflictos en ficheros compartidos, `TEMP_MOCKS` pendientes>
```

Be truthful: if a check was not run (no network, `glab` missing, tests broken by the environment), say so in the note.

## 5. Mode B: reviewing a teammate's MR

1. Gather the MR without touching the user's working tree:
   ```bash
   glab mr view <iid>                 # title, author, source/target branch, description
   glab mr diff <iid>                 # diff as GitLab shows it
   git fetch origin <source_branch> environment/test
   git diff origin/environment/test...origin/<source_branch>     # use for exact line numbers
   glab ci status --branch <source_branch>                       # pipeline result, if any
   ```
   If the target branch is not `environment/test`, point that out (Importante, or Crítico if it targets `master`).
2. Apply sections 1 (back-merge rule) and 3. Run `nx` checks locally only if the user asks, in a separate worktree.
3. Present findings in chat with the section 6 format, then **ask for confirmation** before posting:
   ```bash
   node .claude/skills/mr-review/scripts/gitlab-mr.mjs note --mr <iid> --file tmp/mr-review/revision-<iid>.md
   ```

## 6. Findings format (Spanish; omit empty sections)

```markdown
### Crítico (Bloqueante antes de fusionar)

- **[libs/data/src/lib/mappers/gestion-proyecto-reverse/proyecto-recuperado.mapper.ts:42]** <Problema>. **Propuesta:** <corrección concreta>.

### Importante (Recomendado corregir)

- **[archivo:línea]** …

### Menor / Sugerencia (Opcional)

- **[archivo:línea]** …

### Resumen

<Dos frases: valoración global y si está lista para fusionar.>
```

- Paths are repo-relative. Line numbers refer to the new file version.
- Each finding gives the cause, the impact (for example "al recuperar un proyecto se pierde el dato"), and the fix. No vague remarks.
- If there are no findings, say so in the Resumen and list what was verified.

## 7. `gitlab-mr.mjs` reference

| Command                                                                                  | Effect                                                                                      |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `note [--mr <iid>] [--file <path>] [--dry-run]`                                          | Posts the body (stdin or file) as an MR note. Without `--mr`, uses the current branch's MR. |
| `create --title "<t>" [--target environment/test] [--draft] [--file <path>] [--dry-run]` | Creates the MR with `--remove-source-branch`. Refuses if an open MR already exists.         |

- Requires `glab` installed and logged in to `gitlab.caser.local` (check with `glab auth status --hostname gitlab.caser.local`). If it is missing, tell the user: install it (`winget install GLab.GLab` or `scoop install glab`), then run `glab auth login --hostname gitlab.caser.local`. Do not fall back to raw `curl` with tokens.
- If `glab` is "not found" right after a winget install, the shell started before PATH was updated. Prefix the command with `PATH="$LOCALAPPDATA/Programs/glab:$PATH"`, or restart VS Code.
- On glab ≥ 1.6x, `mr note` is a command group. The script calls `glab mr note create … --message … --unique` (so a retry never double-posts) and falls back to the legacy `glab mr note <id> --message` on older versions. Verified against glab 1.133.
- `--dry-run` makes no network calls. It only runs `glab mr note --help` locally to pick the right syntax, then prints the command it would run.
