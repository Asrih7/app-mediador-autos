import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { DsRadioGroup, DsRadio, DsInput, DsCard, DsHeading } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { VehiculoStateData } from '@mnv-autos/shared';


@Component({
	selector: 'lib-accesorios-adicionales',
	imports: [
		DsRadioGroup,
		DsRadio,
		DsInput,
		DsCard,
		DsHeading,
		TranslocoDirective
	],
	templateUrl: './accesorios-adicionales.component.html',
	changeDetection: ChangeDetectionStrategy.Eager
})
export class AccesoriosAdicionalesComponent {
	public readonly flowState = input.required<VehiculoStateData>();

	public readonly accesoriosChanged = output<Partial<VehiculoStateData>>();

	protected onRadioFlujoChange(event: CustomEvent<string | number | boolean | null>): void {
		const seleccion = event.detail as 'SI' | 'NO_DECLARAR';
		const targetSubTab = (seleccion === 'SI') ? 'IMPORTE' : undefined;

		this.accesoriosChanged.emit({
			tipoDeclaracionAccesorios: seleccion,
			pestanaAccesoriosActiva: targetSubTab,
			accesoriosSeleccionados: []
		});
	}

	protected onImporteManualChange(event: CustomEvent<string | null | undefined>): void {
		const valor = Number(event.detail);

		if (isNaN(valor) || valor <= 0) {
			this.accesoriosChanged.emit({ accesoriosSeleccionados: [] });
			return;
		}

		// const accesorioManual: Accesorio = {
		// 	id: -1,
		// 	descripcion: 'IMPORTE MANUAL',
		// 	precio: valor,
		// 	categoria: '',
		// 	anyo: '',
		// 	codigo: '',
		// 	idModeloVehiculo: Number(this.flowState().modeloSeleccionado?.id),
		// 	mes: 0
		// };

		this.accesoriosChanged.emit({ importeManualAccesorios: valor });
	}
}
