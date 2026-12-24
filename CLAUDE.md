# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Nx 24 monorepo with an Angular 22 app (standalone components, zoneless change detection, signals) built on the Helvetia Design System (`@helvetia-design/*`, the only design system: use `ds-*` components, `(ds*)` events and Helvetia utility classes; see the `angular-helvetia-ui` skill) and internal `@archit-lib-helvetiang/*` libraries (OCP config, SSO). It is a car insurance (autos) quoting/contracting wizard. The domain language is Spanish (cliente, vehículos, conductores, primas y coberturas, producción, simulación). Node 24.13.1 / npm 11.8.0.

## Commands

Run tasks through `nx`, not the underlying tools directly.

```bash
npm start                         # nx serve mnv-autos-ng (dev server with proxy.config.json)
npm run build:docker              # production build using environment.docker.ts -> dist/repository
npm test                          # unit tests for the app only
npm run lint                      # nx run-many -t lint (all projects)
npm run format / format:check     # Prettier write / check

npx nx test data                  # unit tests for one lib (core | data | features | shared | ui)
npx nx run-many -t test           # all unit tests
npx nx test data -- src/lib/store/conductores.store.spec.ts   # single spec file
npx nx test data -- -t "tipo de carnet"                        # filter by test name
npx nx e2e mnv-autos-ng-e2e       # Cypress e2e
npx nx affected -t lint,test --base=origin/environment/test   # only projects affected by the branch
```

- **Branching:** feature/fix/refactor branches are created from and merged into `environment/test`. Merge requests target `environment/test` on GitLab (`gitlab.caser.local`). Do not use `master` as a base: it is stale (local `master` is the initial commit). `nx.json` sets `defaultBase: origin/environment/test`, so `nx affected`, `nx format:check` and `npm run format:check` compare against it when no `--base` is given. Run `git fetch origin environment/test` first: if the ref cannot be resolved, `nx format` silently falls back to all files. For release or promotion checks against `master`, pass `--base=origin/master` explicitly.

- Unit tests use **Vitest + AnalogJS** (`vite.config.mts` per lib, `vitest.config.ts` in the app), jsdom, `globals: true` (use `vi.fn()`, `describe`, etc. without imports). The `test` target is inferred by the `@nx/vitest` plugin, so it does not appear in `project.json`. `@helvetia-design/*` is inlined in `server.deps` because those packages are ESM, and each `test-setup.ts` stubs `HTMLCanvasElement.getContext` for the lottie animations of the design system.
- `start`, `build:docker` and `preinstall` first run `tools/generate-app-info.js`, which writes `apps/mnv-autos-ng/src/assets/config/app-info.json` from `package.json` and `config.json`.
- Commit messages are checked by commitlint (Conventional Commits, enforced by a husky `commit-msg` hook). The `pre-push` hook runs test and build for `--projects=tag:lib`, but no project currently has a `lib` tag (tags are `scope:*`), so that hook matches nothing.
- Prettier settings: tabs, single quotes, no trailing commas, line width 120.

## Architecture

### Layering (enforced by `@nx/enforce-module-boundaries` in `eslint.config.mjs`)

| Project (tag)             | Purpose                                                       | May import                 |
| ------------------------- | ------------------------------------------------------------- | -------------------------- |
| `apps/mnv-autos-ng` (app) | Orchestration only: routes, `app.config.ts`, i18n init        | features, core, shared, ui |
| `libs/features`           | Page/smart components for each wizard step                    | data, ui, shared, core     |
| `libs/core`               | Auth/session, interceptors, guards, wizard navigation         | shared, data               |
| `libs/data`               | API services, DTOs, mappers, signal stores, validators        | shared                     |
| `libs/ui`                 | Reusable presentational components                            | shared                     |
| `libs/shared`             | Models, tokens (`API_CONFIG_TOKEN`), utils, directives, mocks | shared                     |

Import libs through the path aliases in `tsconfig.base.json` (`@mnv-autos/core`, `@mnv-autos/data`, …). `features` also exposes one secondary entry point per wizard step (`@mnv-autos/features/tu-cliente`, `/vehiculos`, `/conductores`, `/primas-y-coberturas`, `/produccion`, `/simulacion`, `/shell`). Each one is lazy-loaded from `app.routes.ts`, so a new step needs an `index.ts`, a tsconfig path alias, and a route.

### Wizard flow

- Routes under `ShellComponent`: `tu-cliente → vehiculos → intervinientes → primas-y-coberturas → produccion` (the `intervinientes` route loads the `conductores` entry point; `produccion` has its own child `PRODUCCION_ROUTES`). `simulacion` and `recuperar-proyectos` sit outside the shell. All routes use `HeOCPSSOAuthGuardService`.
- `wizardGuard` (`libs/core/src/lib/guards`) asks `InsuranceFlowService` (`libs/core/src/lib/navigation`), which owns `WIZARD_STEPS` and the per-step access rules. Each step can be reached only once the earlier steps are complete. Precotización mode skips this check.

### State (`libs/data/src/lib/store`)

- Root-provided `@Injectable` stores built on Angular signals (no NgRx). Each page store implements `IPageStore<T>`: `state`, `isComplete`, `updateData`, `clear`.
- `GlobalInsuranceStore` combines the page stores. Its completion signals chain step to step (`isClienteComplete → isVehiculoComplete → …`), and these drive navigation. It also persists a snapshot of the flow to `sessionStorage` (`FLOW_STORAGE_KEY`), restores it, and switches between `COTIZACION` and `SIMULACION` modes.
- `ConfiguracionTransversalStore` holds backend field configuration (`campos` with `idCampo`, `visible`, `obligatorio`, `valorPorDefecto`, `valoresPosibles`). Field defaults and visibility come from it.

### Mapping to and from the backend

- `services/api/*` call the BFF (`/mnv-bff-autos-sb`) and the security service (`/mnv-seguridad-sb`). Paths come from `environment.apiPaths` through `API_CONFIG_TOKEN`. Locally these are proxied to the test environment (`apps/mnv-autos-ng/proxy.config.json`).
- `mappers/` converts API DTOs to domain models. `mappers/gestion-proyecto-engine/` builds the large `GestionProyectoRequestDto` (cotizar, derogación, contratar) from all page states, one block mapper per section in `blocks/`. `mappers/gestion-proyecto-reverse/` does the reverse: it rebuilds page states from a recovered project. Keep both directions in sync when adding fields. `TEMP_MOCKS`, exported from `gestion-proyecto.mapper.ts`, holds hardcoded values that are still pending. The `contrato`, `mediador`, `negociacion` and `riesgos-autos` block mappers and `mappers/primas-y-coberturas.mapper.ts` import it. Other placeholders follow the same convention, for example `POLIZA_ANTERIOR_MOCK` in `services/api/poliza-anterior.service.ts`.

### App bootstrap (`apps/mnv-autos-ng/src/app/app.config.ts`)

Zoneless change detection, an HTTP `authInterceptor`, OCP SSO, the Helvetia DS provider (`provideDesignSystem`), Transloco i18n, and app initializers for i18n and authentication. `environment.ts` is swapped for `environment.docker.ts` in the docker build.

### i18n

Uses Transloco. Translations are in `apps/mnv-autos-ng/src/assets/i18n/{es,en}.json` and the default language is `es`. To add a language, create `<lang>.json` and add it to `availableLangs` in `app.config.ts`. Nothing else needs to change.

<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- You have access to the Nx MCP server and its tools, use them to help the user
- When answering questions about the repository, use the `nx_workspace` tool first to gain an understanding of the workspace architecture where applicable.
- When working in individual projects, use the `nx_project_details` mcp tool to analyze and understand the specific project structure and dependencies
- For questions around nx configuration, best practices or if you're unsure, use the `nx_docs` tool to get relevant, up-to-date docs. Always use this instead of assuming things about nx configuration
- If the user needs help with an Nx configuration or project graph error, use the `nx_workspace` tool to get any errors

<!-- nx configuration end-->
