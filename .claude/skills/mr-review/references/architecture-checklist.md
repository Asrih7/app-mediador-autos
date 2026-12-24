# mr-review: detailed checklist, examples and snippets

Supporting material for `SKILL.md`. Run commands from the repo root in Git Bash. `BASE=origin/environment/test`.

## 1. Nx boundaries and imports

```bash
# Added lines with relative imports that climb out of a lib, or deep imports into another lib's src/
git diff $BASE...HEAD -U0 -- 'libs/**/*.ts' 'apps/**/*.ts' \
  | grep -nE "^\+.*from '((\.\./){3,}|@mnv-autos/[a-z-]+/src/)"
```

```ts
// ❌ libs/features/src/lib/conductores/conductores.component.ts
import { ConductoresStore } from '../../../../data/src/lib/store/conductores.store';
import { VehiculoCardComponent } from '../vehiculos/components/vehiculo-card.component'; // another entry point's internals
// ❌ libs/ui/... → ui may only depend on shared
import { GlobalInsuranceStore } from '@mnv-autos/data';

// ✅
import { ConductoresStore } from '@mnv-autos/data';
import { CardAccordionComponent } from '@mnv-autos/ui';
```

If a `ui` or `data` component needs something from a higher layer, the fix is to move the type, model or token to `libs/shared`, or to pass data through `input()`/`output()`. Never relax `depConstraints`.

## 2. Zoneless and signals

```ts
// ❌ The view never updates without Zone.js
loading = false;
ngOnInit() { this.api.get().subscribe((r) => { this.items = r; this.loading = false; }); }

// ✅
readonly items = toSignal(this.api.get(), { initialValue: [] });
// or
readonly loading = signal(false);
this.api.get().subscribe((r) => { this.items.set(r); this.loading.set(false); });

// ❌ effect used as computed
effect(() => this.total.set(this.primas().reduce((a, p) => a + p.importe, 0)));
// ✅
readonly total = computed(() => this.primas().reduce((a, p) => a + p.importe, 0));
```

Page state belongs in an `IPageStore<T>` (`libs/data/src/lib/models/page-store.interface.ts`) signal store that is `providedIn: 'root'`, not in a component-level `BehaviorSubject`.

## 3. Bidirectional mappers and stores

When a field is added to a page state or DTO, walk this list:

| Place                                                                            | Question                                                                  |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `models/` + DTO in `services/api/`                                               | Type added, optionality correct?                                          |
| `store/<page>.store.ts`                                                          | In the initial state, `updateData`, `isComplete`, `clear()`?              |
| `store/global-insurance.store.ts`                                                | In the completion chain, the `FLOW_STORAGE_KEY` snapshot and its restore? |
| `mappers/gestion-proyecto-engine/blocks/*.mapper.ts` / `request-base.engine.ts`  | Sent in cotizar / derogación / contratar requests as needed?              |
| `mappers/gestion-proyecto-reverse/` (`proyecto-recuperado.mapper.ts`, `blocks/`) | Rebuilt when a project is recovered?                                      |
| `recovery-target.resolver.ts`                                                    | Does the recovery step or target still resolve correctly?                 |
| `ConfiguracionTransversalStore` consumers                                        | Do `visible`, `obligatorio` and `valorPorDefecto` come from `campos`?     |
| specs                                                                            | Is there a forward and a reverse spec for the new field?                  |

```bash
# Compare which mapper directions the branch touched
git diff --name-only $BASE...HEAD -- libs/data/src/lib/mappers libs/data/src/lib/store libs/data/src/lib/models
# New or changed TEMP_MOCKS entries
git diff $BASE...HEAD -U2 | grep -nE "^\+.*TEMP_MOCKS|^\+.*(TODO|FIXME)"
```

Example finding (Spanish):

> **[libs/data/src/lib/mappers/gestion-proyecto-engine/blocks/tomador.mapper.ts:57]** Se envía `fechaCarnet` en el bloque tomador, pero `gestion-proyecto-reverse` no lo reconstruye. **Impacto:** al recuperar un proyecto se pierde el dato y el paso conductores queda incompleto. **Propuesta:** mapearlo en `proyecto-recuperado.mapper.ts` y añadir un caso en su spec.

## 4. Routing and guards

```ts
// ✅ New wizard child under the shell (the shell already has HeOCPSSOAuthGuardService)
{ path: 'nuevo-paso', canActivate: [wizardGuard], loadComponent: () => import('@mnv-autos/features/nuevo-paso').then((m) => m.NuevoPasoComponent) }
// ✅ Top-level route outside the shell: needs the SSO guard itself
{ path: 'simulacion', canActivate: [HeOCPSSOAuthGuardService], loadComponent: ... }
```

Also check `WIZARD_STEPS` and the access rules in `libs/core/src/lib/navigation/insurance-flow.service.ts`, `isPrecotizacion()` in `wizard.guard.ts`, and the `insurance-flow.service.spec.ts` cases.

## 5. i18n snippets

Key parity between `es.json` and `en.json`. Run it on HEAD and on the base, and report only new gaps:

```bash
node -e "
const flat=(o,p='')=>Object.entries(o).flatMap(([k,v])=>v&&typeof v==='object'&&!Array.isArray(v)?flat(v,p+k+'.'):[p+k]);
const d='./apps/mnv-autos-ng/src/assets/i18n/';
const es=new Set(flat(require(d+'es.json'))), en=new Set(flat(require(d+'en.json')));
console.log('Falta en en.json:', [...es].filter(k=>!en.has(k)));
console.log('Falta en es.json:', [...en].filter(k=>!es.has(k)));"
```

Keys that exist on the base but are gone on HEAD (possible loss in a back-merge conflict resolution):

```bash
mkdir -p tmp/mr-review
for l in es en; do git show origin/environment/test:apps/mnv-autos-ng/src/assets/i18n/$l.json > tmp/mr-review/$l.base.json; done
node -e "
const flat=(o,p='')=>Object.entries(o).flatMap(([k,v])=>v&&typeof v==='object'&&!Array.isArray(v)?flat(v,p+k+'.'):[p+k]);
const fs=require('fs');
for (const l of ['es','en']) {
  const base=flat(JSON.parse(fs.readFileSync('tmp/mr-review/'+l+'.base.json','utf8')));
  const head=new Set(flat(JSON.parse(fs.readFileSync('apps/mnv-autos-ng/src/assets/i18n/'+l+'.json','utf8'))));
  console.log(l+'.json: claves eliminadas respecto a la base:', base.filter(k=>!head.has(k)));
}"
```

A removed key is fine only if the author deliberately deleted its last usage (`git grep "<clave>"`). Otherwise it is **Crítico** (a colleague's work was lost).

```html
<!-- ❌ -->
<ds-button>Guardar proyecto</ds-button>
<!-- ✅ -->
<ds-button>{{ 'features.produccion.guardar' | transloco }}</ds-button>
```

## 6. Tests

```ts
// ❌ redundant with globals: true
import { describe, it, expect, vi } from 'vitest';
// ✅
describe('ConductoresStore', () => {
	it('marca el paso como completo con un conductor válido', () => {
		const store = TestBed.inject(ConductoresStore);
		store.updateData(mockConductor);
		expect(store.isComplete()).toBe(true);
	});
});
```

Reuse `libs/shared/src/lib/mocks` (for example `person-options.mock.ts`). Mocks must not contain real NIFs, names or policy numbers.

## 7. Back-merge conflict review

```bash
git log --oneline --merges $BASE..HEAD
git show --remerge-diff <merge-sha> --stat
git show --remerge-diff <merge-sha> -- apps/mnv-autos-ng/src/assets/i18n libs/data/src/lib/mappers/gestion-proyecto-engine/gestion-proyecto.mapper.ts
```

In the remerge diff, lines with `-` under a conflict hunk were dropped by the resolution. If they came from `environment/test` (a colleague's commit) and are not deliberately replaced, report them.
