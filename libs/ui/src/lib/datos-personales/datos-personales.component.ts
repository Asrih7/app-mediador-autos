import { Component, computed, input, output, ChangeDetectionStrategy } from '@angular/core';
import {
	DsButton,
	DsCard,
	DsCardContent,
	DsDatepicker,
	DsHeading,
	DsInput,
	DsNotification,
	DsSelect,
	DsSelectOption
} from '@helvetia-design/angular';
import type { DsSelectCustomEvent } from '@helvetia-design/core';
import { TranslocoDirective, TranslocoPipe } from '@jsverse/transloco';
import { esEmpresa, ScrollOnRenderDirective } from '@mnv-autos/shared';

/**
 * Isolated structural model for dropdown configurations.
 */
export interface DatosPersonaOption {
	label: string;
	value: string;
}

/**
 * Clean data contract for the visual rendering layer.
 * Eliminates all external feature dependencies.
 */
export interface DatosPersonalesUiState {
	tipoDocumento?: string | null;
	numeroDocumento?: string | null;
	nacionalidad?: string | null;
	nombre?: string | null;
	primerApellido?: string | null;
	segundoApellido?: string | null;
	fechaNacimiento?: string | null;
	razonSocial?: string | null;
}

@Component({
	selector: 'lib-datos-personales',
	imports: [
		DsCard,
		DsCardContent,
		DsHeading,
		DsInput,
		DsDatepicker,
		DsSelect,
		DsSelectOption,
		DsButton,
		DsNotification,
		TranslocoDirective,
		TranslocoPipe,
		ScrollOnRenderDirective
	],
	templateUrl: './datos-personales.component.html',
	changeDetection: ChangeDetectionStrategy.Eager
})
export class DatosPersonalesComponent {
	public state = input.required<DatosPersonalesUiState>();
	public dataChange = output<Partial<DatosPersonalesUiState>>();

	public documentTypes = input<readonly DatosPersonaOption[]>([]);
	public nationalities = input<readonly DatosPersonaOption[]>([]);
	public nationalitiesLoading = input(false);
	public nationalitiesError = input(false);
	public retryNationalities = output<void>();
	public showNifNationality = input(false);
	public translationPrefix = input<string>('features.cliente.sections');

	public isSavingProject = input<boolean>(false);

	/** The policyholder is a company (it has a business name instead of personal names). */
	protected readonly isCompany = computed(() => esEmpresa(this.state().tipoDocumento));

	/** Nombre and both apellidos are already filled in. */
	protected readonly areNamesComplete = computed(() => {
		const { nombre, primerApellido, segundoApellido } = this.state();
		return !!nombre && !!primerApellido && !!segundoApellido;
	});

	/** The nationality field applies to NIE always, and to NIF only when the parent enables it. */
	protected readonly showNationality = computed(() => {
		const tipo = this.state().tipoDocumento;
		return tipo === 'NIE' || (tipo === 'NIF' && this.showNifNationality());
	});

	/**
	 * While saving a project, the whole card is hidden when there is nothing left to ask:
	 * the names are already known and neither a business name nor a nationality is needed.
	 */
	protected readonly hideDatosTomador = computed(
		() => this.isSavingProject() && this.areNamesComplete() && !this.isCompany() && !this.showNationality()
	);

	protected readonly esEmpresa = esEmpresa;

	protected onTipoDocumentoChange(event: DsSelectCustomEvent<string | string[] | null>): void {
		const rawValue = event.detail;
		const value = Array.isArray(rawValue) ? rawValue[0] : rawValue;

		if (value) {
			this.dataChange.emit({ tipoDocumento: value });
		}
	}
}
