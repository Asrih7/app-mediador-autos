# Sintaxis heredada (NO usar en código nuevo)

Este fichero es el único lugar del repositorio que nombra el sistema de diseño anterior (Baloise). Sirve para reconocer restos y sustituirlos. El guard `git grep` de `verify-and-commit` lo excluye. Si aparece cualquiera de la columna izquierda en código, es un bug: sustitúyelo por la columna derecha.

| Heredado | Helvetia |
| --- | --- |
| `@baloise/ds-angular`, `Bal*` (`BalButton`, `BalInput`…) | `@helvetia-design/angular`, `Ds*` (`DsButton`, `DsInput`…) |
| `<bal-button>`, `<bal-input>`, `<bal-heading>`, `<bal-card>` … | `<ds-button>`, `<ds-input>`, `<ds-heading>`, `<ds-card>` … |
| `bal-field` + `bal-field-label` + `bal-field-control` | sin envoltorio: `label`, `description`, `invalid`, `invalidText`, `required` en el propio `ds-*` |
| `(balClick)` `(balChange)` `(balInput)` `(balBlur)` | `(dsClick)` `(dsChange)` `(dsInput)` `(dsBlur)` `(dsKeyPress)` |
| `@baloise/ds-icons` (`balIcon*`), `@baloise/ds-brand-icons` (`balBrandIcon*`), `<bal-icon>` | `@helvetia-design/assets` (`Icon*`, `BrandIcon*<Color>`), `<ds-icon [svg]>` |
| `BalToastService` | `DsToastService` / `DsSnackbarService` |
| `@baloise/ds-table`, `ag-grid` con tema `.ag-theme-alpine` | `<table class="ds-table is-wide is-striped">` dentro de `overflow-x-auto` |
| `table-container`, `table is-fullwidth` | `overflow-x-auto`, `ds-table is-wide` |
| `col`, `grid`, `container` | `ds-col`, `ds-grid`, `ds-container` |
| `radius-normal`, `border-width-normal`, `border-width-small` | `radius`, `border-width-base`, (grosor por defecto de `border`) |
| `list has-bullet-check` | `unordered-list has-bullet-circle` |
| `high-definition:`, `widescreen:`, `fullhd:` | `desktop-lg:`, `desktop-xl:`, `desktop-2xl:` |
| `--bal-space-*`, `--bal-radius-*`, `--bal-color-*`, `--p-*` | `--ds-alias-*`, `--ds-global-*` (ver `references/utilities.md` y los tokens) |
| espaciado `x-small`, `small`, `normal`, `large`… | `xs`, `sm`, `base`, `lg`… (ver escala en `SKILL.md`) |
