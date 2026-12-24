import { Component, computed, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import {
	DsCard,
	DsCardContent,
	DsCheckbox,
	DsHeading,
	DsInput,
	DsPhoneInput,
	DsSelect,
	DsSelectOption
} from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { ComunicacionesState, IdiomasStore, isOptionalEmailValid, isOptionalPhoneValid } from '@mnv-autos/data';
import { parsePhoneInput, phoneValueForCountry, phoneValueFromDetail } from '@mnv-autos/ui';
import type { PhoneCountryChangeDetail, PhoneInputDetail } from '@helvetia-design/core/components';

@Component({
	selector: 'lib-comunicaciones',
	imports: [
		DsCard,
		DsCardContent,
		DsCheckbox,
		DsHeading,
		DsInput,
		DsPhoneInput,
		DsSelect,
		DsSelectOption,
		TranslocoDirective
	],
	templateUrl: './comunicaciones.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './comunicaciones.component.scss'
})
export class ComunicacionesComponent {
	public readonly state = input.required<ComunicacionesState>();
	public readonly comunicacionesChange = output<Partial<ComunicacionesState>>();

	constructor() {
		this.idiomasStore.cargarIdiomas();
	}

	private readonly idiomasStore = inject(IdiomasStore);
	protected readonly languages = this.idiomasStore.options;
	protected readonly emailInvalid = computed(() => {
		return !isOptionalEmailValid(this.state().correoElectronico);
	});
	protected readonly phoneInvalid = computed(() => {
		return !isOptionalPhoneValid(this.state().telefono, this.state().telefonoPais);
	});

	protected onTelefonoChange(event: CustomEvent<PhoneInputDetail>): void {
		const telefono = phoneValueFromDetail(event.detail);
		this.comunicacionesChange.emit({ telefonoPais: telefono.countryIso, telefono: telefono.internationalNumber });
	}

	protected onPaisTelefonoChange(event: CustomEvent<PhoneCountryChangeDetail>): void {
		const nationalNumber = parsePhoneInput(this.state().telefono, this.state().telefonoPais).nationalNumber;
		const telefono = phoneValueForCountry(nationalNumber, event.detail.country);
		this.comunicacionesChange.emit({ telefonoPais: telefono.countryIso, telefono: telefono.internationalNumber });
	}

	protected onLanguageChange(event: CustomEvent<string | string[] | null | undefined>): void {
		const rawValue = event.detail;
		const value = Array.isArray(rawValue) ? rawValue[0] : rawValue;
		this.comunicacionesChange.emit({ idioma: value ?? '' });
	}
}
