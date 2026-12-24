import { Component, computed, effect, input, output, signal, ChangeDetectionStrategy } from "@angular/core";
import { DsCard, DsHeading, DsSelect, DsSelectOption, DsSnackbar, DsSpinner } from '@helvetia-design/angular';
import { TranslocoDirective } from "@jsverse/transloco";
import { DropdownOption } from '@mnv-autos/shared';

@Component({
    selector: 'lib-fraccionamiento',
    standalone: true,
    imports: [
        DsCard,
        DsHeading,
        DsSelect,
        DsSelectOption,
        DsSnackbar,
        DsSpinner,
        TranslocoDirective
    ],
    templateUrl: './fraccionamiento.component.html',
    changeDetection: ChangeDetectionStrategy.Eager
})
export class FraccionamientoComponent {
    readonly loadingCotizar = input<boolean>(true);
    readonly areModalidadesLoaded = input<boolean>(false);

    // Lista con valores posibles
    readonly periodosCobro = input.required<DropdownOption[]>();

    // Valor guardado en store
    readonly _fraccionamiento = input.required<DropdownOption>();

    // Valor local
    readonly fraccionadoSeleccionado = signal<string>("");

    readonly recalcular = output<DropdownOption>();
    readonly diferencias = output<boolean>();

    readonly areDiffs = computed(() =>
        this._fraccionamiento().value !== this.fraccionadoSeleccionado()
    )

    constructor() {
        effect(() => {
            this.fraccionadoSeleccionado.set(this._fraccionamiento().value);
        });

        effect(() => {
            this.diferencias.emit(this.areDiffs());
        })
    }

    cambiarFraccionado(ev: CustomEvent) {
        this.fraccionadoSeleccionado.set(ev.detail);
    }

    aplicarFraccionado() {
        const fraccionamiento = {
            value: this.fraccionadoSeleccionado(),
            label: this.periodosCobro().find(f => f.value === this.fraccionadoSeleccionado())?.label || ''
        }
        this.recalcular.emit(fraccionamiento);
    }
}