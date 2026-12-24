import { Component, input, output } from '@angular/core';
import { DsCard, DsDatepicker, DsHeading, DsInput, DsSelect, DsSelectOption } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { createEmptyDireccion, DropdownOption, esEmpresa, Person, ScrollOnRenderDirective } from '@mnv-autos/shared';

@Component({
	selector: 'lib-datos-cliente',
	imports: [
		DsCard,
		DsHeading,
		DsInput,
		DsDatepicker,
		DsSelect,
		DsSelectOption,
		TranslocoDirective,
		ScrollOnRenderDirective
	],
	templateUrl: './datos-cliente.component.html'
})
export class DatosClienteComponent {
	/** El tomador: la misma persona que usan propietario y conductores. */
	public state = input.required<Person>();
	public dataChange = output<Partial<Person>>();

	public nationalities = input<readonly DropdownOption[]>([]);

	protected readonly esEmpresa = esEmpresa;

	inputDireccion(input?: string) {
		this.dataChange.emit({ direccion: { ...createEmptyDireccion(), codigoPostal: input ?? '' } });
	}
}
