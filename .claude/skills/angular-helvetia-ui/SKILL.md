---
name: angular-helvetia-ui
description: Workspace rules for Angular 22 UI work in mnv-autos-ng. Use when creating or modifying Angular components, templates, forms, tables, or styles (.ts components, .html templates, .scss files) in apps/mnv-autos-ng or libs/{ui,features}, including Helvetia Design System (ds-*) markup, @helvetia-design/* imports, ds-* events, utility classes, responsive layout, design tokens, and Transloco translations.
---

# Angular 22 + Helvetia Design System: UI rules

Helvetia (`@helvetia-design/*` 0.2.x) is the only design system in this repo. Follow these rules for any component, template, form, table, or style change. When a fact is not in this skill, look it up in the installed package (section 5) instead of guessing.

## 1. Angular 22 zoneless and signals

The app bootstraps with `provideZonelessChangeDetection()` (`apps/mnv-autos-ng/src/app/app.config.ts`). There is no Zone.js change detection.

- **Standalone components only.** No NgModules. `standalone: true` is the default, so leave it out. List every `Ds*` component and directive you use in `imports`.
- **`inject()` over constructor injection.** Write `private readonly store = inject(MyStore);`. Use a constructor only to register `effect()`s.
- **Signal APIs:** `input()` / `input.required()`, `output()`, `model()`, `computed()`, `signal()`. Do not use `@Input()`, `@Output()`, `EventEmitter`, or getters for derived values.
- **Built-in control flow:** `@if` / `@else`, `@for (x of xs(); track x.id)` (a meaningful `track`, never `$index` when an id exists), `@switch`. Do not use `*ngIf`, `*ngFor`, or `ngSwitch`.
- **Never rely on Zone.js change detection.** Changing a plain field inside a subscription, `setTimeout`, promise, or DOM callback does not re-render. Keep view state in signals, or use `toSignal()`. Do not call `detectChanges()` or `NgZone` as a workaround.
- In specs, use `await fixture.whenStable()` after changing state, not `fakeAsync` / `tick`.

### Workspace conventions

- `libs/ui` holds presentational components: only `input()` / `output()`, no store or API injection, exported from `libs/ui/src/index.ts`.
- `libs/features` holds smart page and section components. They `inject()` stores from `@mnv-autos/data` and pass data into `@mnv-autos/ui` components.
- Selector prefix is `lib-` in libs (`app-` in the app). Use separate `templateUrl` and `styleUrl` files.

## 2. Helvetia components

Components are web components (`ds-*`, Stencil) wrapped by standalone Angular classes. A tag `ds-select-option` is the class `DsSelectOption`.

- **Imports:** components, services and `provideDesignSystem` come from `@helvetia-design/angular`. Event and config types (`DsInputCustomEvent`, `DsSelectCustomEvent`, `DsDatepickerCustomEvent`, `DsConfigState`, `DsLanguage`) and `onDsConfigChange` come from `@helvetia-design/core`. Import components one by one, never a whole module.
- **Events** use the `ds` prefix. Type the handler argument with the matching `*CustomEvent<T>` (for example `DsInputCustomEvent<string | null>`) and read the value from `ev.detail`: `(dsInput)`, `(dsChange)`, `(dsClick)`, `(dsBlur)`, `(dsFocus)`, `(dsKeyPress)`. `ds-input` and `ds-datepicker` emit `null` when cleared, so normalise with `?? ''` before storing a `string`.
- **Forms have no wrapper.** The label, description, error and "optional" marker are props of the control itself: `<ds-input [label]="t('correo.label')" [required]="false" [invalid]="invalid()" [invalidText]="t('correo.error')" ...>`.
  - `required` defaults to `true`. Pass `[required]="false"` explicitly for optional fields (it renders the "(opcional)" suffix).
  - With `ReactiveFormsModule`, the Angular integration sets `invalid`/`invalidText` automatically when the control is touched and invalid. Set `autoInvalidOff` to opt out.
  - Options for `ds-select` come from `[options]` / `[optionGroups]` or from child `ds-select-option` elements.
  - Radio groups: `tile` for card-like options, `hideTrigger` to hide the radio dot, `cols` / `colsTablet` / `colsMobile` for columns.
- **Icons:** import the SVG constant from `@helvetia-design/assets` and bind it: `protected readonly iconoBuscar = IconSearch;` then `<ds-icon [svg]="iconoBuscar" size="md" aria-hidden="true">`. UI icons are `Icon*`, illustrative ones `BrandIcon*<Color>` (for example `BrandIconCarPurple`). Sizes: `sm | md | lg | xl`.
- **Notifications:** inline messages use `ds-notification`; transient ones use `DsToastService` / `DsSnackbarService`. `DsToastService.create()` requires a **non-empty** `heading` (an empty string makes `ds-toast` log `Property "heading" is required` in the console): pass a translated title, for example `notificaciones_toast.titulo_<severity>` as in `libs/core/src/lib/services/notification-listener.service.ts`. It returns the id: close with `dismiss(id)`. `DsSnackbarService`/`ds-snackbar` take `message` too.
- **Modals:** `DsModalService.create(Component, props?, { closable, modalWidth, fullscreen, label })` returns a `DsModalRef` already presented: there is no `present()`, no `backdropDismiss`, and props arrive through `DS_MODAL_DATA`. Read the result with `await ref.onDidDismiss()`; `data` is `unknown`, so cast it.
- **Options and loading:** `ds-select-option` has only `value` and `disabled` (the label is its text content: never bind `[label]`). `loading` exists on `ds-input`, `ds-datepicker` and `ds-radio-group` but **not** on `ds-select`: for a select, combine `[disabled]` with a "cargando…" `placeholder`.
- **`required` is explicit:** it defaults to `true` on every field control. State it on each one (`[required]="true"` or `"false"`), deriving optionality from the validators in `libs/data/src/lib/validators`, not from the old markup.
- **Event details:** `ds-checkbox (dsChange)` carries a `boolean`; `ds-select (dsChange)` carries `string | string[] | null` (reduce it to the type you store); `ds-tabs` and `ds-steps (dsChange)` carry an object (`$event.detail.value`).
- **Icon names:** every legacy `balBrandIconXPurple` / `balIconX` has a same-named `BrandIconXPurple` / `IconX` in `@helvetia-design/assets`. `ds-button [icon]` takes an icon name (`'edit'`, `'plus'`), `ds-icon [svg]` an SVG constant.
- **Language and region:** `provideDesignSystem({ defaults })` configures the DS, `DsConfigService` and `onDsConfigChange` keep it in sync with Transloco (see `initializeI18n`).
- **Tables:** wrap in `overflow-x-auto` and use `<table class="ds-table is-wide is-striped">`. See `libs/features/src/lib/recuperar-proyectos`. Helvetia ships no data-grid theme: do not add a grid library without agreeing it first.
- **Specs:** specs that render DS components provide `provideDesignSystem()`. The `test-setup.ts` of ui/core/features stubs `HTMLCanvasElement.getContext` (Helvetia's lottie needs it), and Vitest inlines `/@helvetia-design/` through `server.deps.inline`.

Full prop/event/slot tables for the components in use: `references/components.md` (generated).

## 3. Utility classes and responsive layout

- **Prefer Helvetia utility classes over custom SCSS** for spacing, flex, layout, sizing, borders, elevation and typography. Write component `.scss` only when no utility fits, and then use tokens, not hardcoded px or hex.
- **Spacing scale (canonical short names):** `3xs 2xs xs sm base md lg xl 2xl 3xl 4xl`, plus `none` and `auto`. Applies to `m|mx|my|mt|mr|mb|ml|p|px|py|pt|pr|pb|pl|gap|column|row`, for example `mb-base`, `px-lg`, `gap-sm`. The longer names (`x-small`, `normal`, `large`, …) are second spellings of the same tokens: do not use them in new code. Mapping: `xx-small→2xs`, `x-small→xs`, `small→sm`, `normal→base`, `medium→md`, `large→lg`, `x-large→xl`, `xx-large→2xl`, `xxx-large→3xl`.
- **Classes that do not exist** (carried over from the old system, they silently do nothing): `text-blue`, `text-light`, `text-muted` (use `text-hint`), `text-body-small` (`text-sm`), `m-0` (`m-none`), `font-bold` (`font-weight-bold`), `title`, `subtitle`. Check with the `grep` in section 5 before using any class you are not sure about.
- **Fonts:** the DS self-hosts its fonts through `design-system.local`. The app ships no font files or font variables; set `font-family` only with `var(--ds-alias-text-family-text)` (or `-heading`).
- **Grid:** `ds-grid` (add `is-multiline` to wrap) with `ds-col is-N` children, N from 1 to 12, for example `<div class="ds-grid is-multiline w-full"><ds-input class="ds-col is-4 mobile:is-12">`.
- **Mobile-first breakpoints.** Unprefixed classes are the base. Prefixes override upwards or downwards:

  | Prefix | Media query |
  | --- | --- |
  | `mobile:` | `max-width: 768px` |
  | `touch:` | `max-width: 1023px` |
  | `tablet:` | `min-width: 769px` |
  | `tablet-only:` | `769px` to `1023px` |
  | `desktop:` | `min-width: 1024px` |
  | `desktop-only:` | `1024px` to `1279px` |
  | `desktop-lg:` | `min-width: 1280px` |
  | `desktop-xl:` | `min-width: 1440px` |
  | `desktop-2xl:` | `min-width: 1920px` |

  Prefixes exist for spacing (`m*`, `p*`, `gap*`), `flex*`, `hidden`, `z-index`, position and `is-N` grid columns (`hover:` and `active:` exist too), but **not** for every utility: width/height/max-width have no responsive variants. Do the responsive layout in the template (`ds-grid` with `ds-col is-12 tablet:is-4 desktop:is-2`, `tablet:p-lg`...) rather than with `@media` in SCSS; verify a prefixed class exists with the `grep` in section 5. Prefer `tablet:` / `desktop:` for scaling up; use `mobile:` only for a deliberate small-screen override.
- **Tokens:** `--ds-alias-*` (semantic: `--ds-alias-space-gap-base`, `--ds-alias-text-color-primary`, `--ds-alias-surface-white`, `--ds-alias-border-color-grey-light`, `--ds-alias-radius-base`), `--ds-global-*` (raw scales such as `--ds-global-font-weight-*`) and `--ds-device-*` (responsive spacing). Prefer alias tokens. Per-component hooks look like `--ds-notification-success-color-background`.
- Styles are wired in `apps/mnv-autos-ng/src/styles.scss`: `@helvetia-design/tokens/css/base`, `@helvetia-design/styles/css/design-system.local` (self-hosts the fonts from `@helvetia-design/assets`) and `@helvetia-design/styles/css/utilities`. All utilities are always loaded; nothing needs an extra `@use`.
- Stay within the `anyComponentStyle` budget (6 kB warning, 10 kB error).

Class lists and groups: `references/utilities.md` (generated).

## 4. i18n (`@jsverse/transloco`)

Always use `@jsverse/transloco` (`TranslocoPipe`, `TranslocoDirective`, or `TranslocoService`) for app and feature text (`apps/mnv-autos-ng/src/assets/i18n/{es,en}.json`). Never import `@ngx-translate/core` in new code (it exists only for `@archit-lib-helvetiang/*` compatibility).

- Preferred pattern: one scoped directive at the root of the template.
  ```html
  <section *transloco="let t; prefix: 'features.primas.sections.coberturas_opcionales'">
  	<ds-heading level="h3">{{ t('titulo_seccion') }}</ds-heading>
  </section>
  ```
- Key structure: `features.<step>.<section>.<key>` for wizard features, and top-level blocks such as `recuperar_proyectos` and `auth` for other pages. Use `snake_case`.
- Add every new key to **both** `es.json` (default) and `en.json`, with no duplicated top-level keys (a duplicate silently drops the first block when the JSON is parsed). Check parity by comparing the flattened key sets of both files. Do not hardcode visible text in templates or TS. Use `TranslocoService.translate()` only outside templates.

## 5. Looking things up (do this instead of guessing)

The installed docs are the source of truth for the installed version:

```bash
# one component: props, events (with detail type), slots
node -e "const d=require('./node_modules/@helvetia-design/core/docs/components.json');const c=d.components.find(x=>x.tag==='ds-select');console.log(JSON.stringify({props:c.props.map(p=>p.name+': '+p.complexType.resolved),events:c.events.map(e=>e.event+': '+e.detail),slots:c.slots.map(s=>s.name)},null,1))"
# does a utility class exist?
grep -oE "\.mb-lg[,{ :]" node_modules/@helvetia-design/styles/dist/css/utilities.css | head -1   # empty output = the class does not exist (a plain "^\.mb-lg{" misses grouped selectors)
# icon export names
grep -ohE "(Brand)?Icon[A-Za-z]*Search[A-Za-z]*" node_modules/@helvetia-design/assets/dist/src/icons/svg.d.ts | sort -u
```

Other sources: `core/docs/tags.json` (all tags), `angular/dist/types/helvetia-design-angular.d.ts` (Angular classes and services), `styles/dist/docs/design-system.json` (utility to token map), `tokens/dist/docs/base.tokens.json` (tokens). If you find leftover legacy markup in the repo, `references/legacy-map.md` lists the replacements. Never write that legacy syntax in new code.

## 6. Formatting

Follow `.prettierrc`: tabs, single quotes, no trailing commas, printWidth 120, tabWidth 2.

- Some existing files use spaces and double quotes. Do not copy that style. Format whatever you touch with `npx prettier --write <files>` or `npm run format`.
- Before finishing, run `npx nx lint <project>` and `npx nx test <project>` for the projects you changed.
