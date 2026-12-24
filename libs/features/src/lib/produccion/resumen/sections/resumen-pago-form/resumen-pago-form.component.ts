import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import {
	DsCard,
	DsCardContent,
	DsCheckbox,
	DsContent,
	DsHeading,
	DsIcon,
	DsInput,
	DsLabel,
	DsRadio,
	DsRadioGroup,
	DsStack
} from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';

export interface FormaPagoViewModel {
	codigo: string;
	descripcion: string;
	icono: string;
}

@Component({
	selector: 'lib-resumen-pago-form',
	imports: [
		ReactiveFormsModule,
		DsCard,
		DsCardContent,
		DsHeading,
		DsInput,
		DsCheckbox,
		DsStack,
		DsContent,
		DsIcon,
		DsRadioGroup,
		DsRadio,
		DsLabel,
		TranslocoDirective
	],
	templateUrl: './resumen-pago-form.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './resumen-pago-form.component.scss'
})
export class ResumenPagoFormComponent {
	readonly form = input.required<FormGroup>();

	readonly opcionesResto = input.required<FormaPagoViewModel[]>();
	readonly opcionesPrimerPago = input.required<FormaPagoViewModel[]>();
	readonly restoDomiciliado = input.required<boolean>();
	readonly primerPagoDiferente = input.required<boolean>();
}
