import { Component, computed, input, output, ChangeDetectionStrategy } from "@angular/core";
import {
    DsButton,
    DsButtonGroup,
    DsCard,
    DsHeading,
    DsInput,
    DsSelect,
    DsSelectOption
} from "@helvetia-design/angular";
import { TranslocoDirective } from "@jsverse/transloco";

import { DropdownOption, SeguroAnteriorState } from "@mnv-autos/shared";

@Component({
    selector: 'lib-seguro-anterior',
    standalone: true,
    imports: [
        DsButton,
        DsButtonGroup,
        DsHeading,
        DsCard,
        DsInput,
        DsSelect,
        DsSelectOption,
        TranslocoDirective,
    ],
    templateUrl: './seguro-anterior.component.html',
    changeDetection: ChangeDetectionStrategy.Eager
})
export class SeguroAnteriorComponent {

    readonly state = input.required<SeguroAnteriorState>();
    readonly stateChange = output<SeguroAnteriorState>();

    readonly aseguradoras = input<DropdownOption[]>([]);
    readonly aniosAsegurado = input<DropdownOption[]>([]);
    readonly numeroSiniestros = input<DropdownOption[]>([]);

    readonly precotizado = input<boolean>(false);

    readonly polizaValida = computed(() =>
        /^\d{5}$/.test(this.state().digitosPoliza)
    );

    onClick(seguroAnterior: boolean) {
        if (seguroAnterior) {
            this.stateChange.emit({
                ...this.state(),
                seguroAnterior,
            })
        } else {
            this.stateChange.emit({
                ...this.state(),
                seguroAnterior,
                aseguradoraId: '',
                aniosAsegurado: '',
                siniestros: '',
                digitosPoliza: '',
            })
        }
    }

    onSelectChange(ev: CustomEvent, field: 'aseguradoraId' | 'aniosAsegurado' | 'siniestros') {
        this.stateChange.emit({
            ...this.state(),
            [field]: String(ev.detail)
        })
    }

    onInputChange(ev: CustomEvent) {
        this.stateChange.emit({
            ...this.state(),
            digitosPoliza: String(ev.detail)
        })
    }
}